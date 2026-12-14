import fs from 'node:fs/promises';
import type { RequestHandler } from 'express';
import { Router } from 'express';
import type { Multer } from 'multer';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import {
  listAppointments,
  updateAppointmentStatus,
} from '../services/appointmentService.js';
import { recordAudit } from '../services/auditService.js';
import {
  createService,
  deletePortfolioItemById,
  deleteServiceById,
  getPublicSiteSettings,
  insertPortfolioItem,
  listAdminServices,
  listPortfolioItems,
  updatePortfolioItemById,
  updateServiceById,
  updateSiteSettings,
} from '../services/catalogService.js';
import { transcodeUploadedMedia } from '../services/mediaTranscoder.js';
import type { StorageProvider } from '../services/storageProvider.js';
import {
  createPortfolioMetaSchema,
  createServiceSchema,
  serviceUpdateSchema,
  updateAppointmentStatusSchema,
  updatePortfolioSchema,
  updateSettingsSchema,
} from '../validators/schemas.js';

export function createCmsRouter(options: {
  db: DatabaseSync;
  config: AppConfig;
  storage: StorageProvider;
  authGuard: RequestHandler;
  uploadLimiter: RequestHandler;
  uploader: Multer;
}): Router {
  const router = Router();
  router.use(options.authGuard);

  router.get('/services', (_req, res) => {
    res.json({ services: listAdminServices(options.db) });
  });

  router.post('/services', (req: AuthenticatedRequest, res) => {
    const parsed = createServiceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Datos de servicio inválidos.' });
      return;
    }

    const service = createService(options.db, parsed.data);
    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'service.created',
      targetType: 'service',
      targetId: service.id,
      ipAddress: extractClientIp(req),
      meta: { name: service.name, category: service.category },
    });
    res.status(201).json({ service });
  });

  router.delete('/services/:id', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de servicio inválido.' });
      return;
    }

    const deleted = deleteServiceById(options.db, id);
    if (!deleted) {
      res.status(404).json({ error: 'Servicio no encontrado.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'service.deleted',
      targetType: 'service',
      targetId: id,
      ipAddress: extractClientIp(req),
    });
    res.json({ ok: true });
  });

  router.patch('/services/:id', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID de servicio inválido.' });
      return;
    }

    const parsed = serviceUpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Datos inválidos.' });
      return;
    }

    const updated = updateServiceById(options.db, id, parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'Servicio no encontrado.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'service.updated',
      targetType: 'service',
      targetId: id,
      ipAddress: extractClientIp(req),
      meta: parsed.data,
    });
    res.json({ service: updated });
  });

  router.get('/portfolio', (_req, res) => {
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
        res.status(400).json({
          error: parsed.error.issues[0]?.message ?? 'Metadatos de portafolio inválidos.',
        });
        return;
      }

      try {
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

    const deleted = await deletePortfolioItemById(options.db, options.storage, id);
    if (!deleted) {
      res.status(404).json({ error: 'Elemento no encontrado.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'portfolio.deleted',
      targetType: 'portfolio_item',
      targetId: id,
      ipAddress: extractClientIp(req),
    });
    res.json({ ok: true });
  });

  router.get('/appointments', (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    res.json({ appointments: listAppointments(options.db, status) });
  });

  router.patch('/appointments/:id/status', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }

    const parsed = updateAppointmentStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Estado de cita inválido.' });
      return;
    }

    const updated = updateAppointmentStatus(options.db, id, parsed.data.status);
    if (!updated) {
      res.status(404).json({ error: 'Cita no encontrada.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'appointment.status_changed',
      targetType: 'appointment',
      targetId: id,
      ipAddress: extractClientIp(req),
      meta: { status: parsed.data.status },
    });
    res.json({ appointment: updated });
  });

  router.get('/settings', (_req, res) => {
    res.json({ settings: getPublicSiteSettings(options.db) });
  });

  router.patch('/settings', (req: AuthenticatedRequest, res) => {
    const parsed = updateSettingsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Formato de configuración inválido.' });
      return;
    }

    const settings = updateSiteSettings(options.db, parsed.data);
    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'settings.updated',
      targetType: 'site_settings',
      ipAddress: extractClientIp(req),
    });
    res.json({ settings });
  });

  return router;
}
