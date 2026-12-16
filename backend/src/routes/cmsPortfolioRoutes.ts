import fs from 'node:fs/promises';
import type { RequestHandler } from 'express';
import { Router } from 'express';
import type { Multer } from 'multer';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import { recordAudit } from '../services/auditService.js';
import { computeStorageStats } from '../services/backupService.js';
import {
  deletePortfolioItemById,
  insertPortfolioItem,
  listPortfolioItems,
  purgeExpiredTrashItems,
  updatePortfolioItemById,
} from '../services/catalogService.js';
import { transcodeUploadedMedia } from '../services/mediaTranscoder.js';
import type { StorageProvider } from '../services/storageProvider.js';
import {
  createPortfolioMetaSchema,
  updatePortfolioSchema,
} from '../validators/schemas.js';

export function createCmsPortfolioRouter(options: {
  db: DatabaseSync;
  config: AppConfig;
  storage: StorageProvider;
  uploadLimiter: RequestHandler;
  uploader: Multer;
}): Router {
  const router = Router();

  router.get('/portfolio', async (_req, res) => {
    await purgeExpiredTrashItems(options.db, options.storage).catch(() => undefined);
    res.json({ items: listPortfolioItems(options.db, { includeHidden: true }) });
  });

  router.post(
    '/portfolio',
    options.uploadLimiter,
    options.uploader.single('media'),
    async (req: AuthenticatedRequest, res, next) => {
      const uploadedFile = req.file;
      if (!uploadedFile) {
        res.status(400).json({ error: 'Debes adjuntar una imagen o video en el campo media.' });
        return;
      }

      const parsed = createPortfolioMetaSchema.safeParse(req.body);
      if (!parsed.success) {
        await fs.unlink(uploadedFile.path).catch(() => undefined);
        res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Metadatos inválidos.' });
        return;
      }

      try {
        const stats = await computeStorageStats(options.db, options.config);
        const quotaBytes = options.config.volumeQuotaMb * 1024 * 1024;
        if (stats.totalBytes + uploadedFile.size > quotaBytes * 0.94) {
          await fs.unlink(uploadedFile.path).catch(() => undefined);
          res.status(507).json({
            error:
              'Espacio cercano al límite del volumen. Vacía la Papelera o elimina piezas antiguas antes de subir nuevas.',
          });
          return;
        }

        const transcoded = await transcodeUploadedMedia({
          rawPath: uploadedFile.path,
          mimeType: uploadedFile.mimetype,
          originalBytes: uploadedFile.size,
          uploadsDir: options.config.uploadsDir,
          ffmpegPath: options.config.ffmpegPath,
          storage: options.storage,
        });

        const item = insertPortfolioItem(options.db, {
          title: parsed.data.title,
          caption: parsed.data.caption,
          category: parsed.data.category,
          projectGroup: parsed.data.projectGroup,
          clientName: parsed.data.clientName,
          packageBundle: parsed.data.packageBundle,
          marketingSummary: parsed.data.marketingSummary,
          featured: parsed.data.featured,
          published: parsed.data.published,
          ...transcoded,
        });

        recordAudit(options.db, {
          actor: req.authSession?.email ?? 'admin',
          action: 'portfolio.created',
          targetType: 'portfolio_item',
          targetId: item.id,
          ipAddress: extractClientIp(req),
          meta: {
            mediaType: item.mediaType,
            originalBytes: item.originalBytes,
            optimizedBytes: item.optimizedBytes,
          },
        });

        res.status(201).json({ item });
      } catch (err) {
        await fs.unlink(uploadedFile.path).catch(() => undefined);
        next(err);
      }
    },
  );

  router.patch('/portfolio/:id', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }

    const parsed = updatePortfolioSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Datos inválidos.' });
      return;
    }

    const updated = updatePortfolioItemById(options.db, id, parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'Elemento de portafolio no encontrado.' });
      return;
    }
    res.json({ item: updated });
  });

  router.delete('/portfolio/:id', async (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }

    const movedToTrash = await deletePortfolioItemById(options.db, options.storage, id);
    if (!movedToTrash) {
      res.status(404).json({ error: 'Elemento no encontrado.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'portfolio.trashed',
      targetType: 'portfolio_item',
      targetId: id,
      ipAddress: extractClientIp(req),
    });
    res.json({ ok: true });
  });

  return router;
}
