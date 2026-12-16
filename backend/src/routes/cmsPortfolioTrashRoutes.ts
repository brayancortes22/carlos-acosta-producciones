import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import { recordAudit } from '../services/auditService.js';
import {
  listTrashedPortfolioItems,
  purgeExpiredTrashItems,
  purgePortfolioItemById,
  restorePortfolioItemById,
} from '../services/catalogService.js';
import type { StorageProvider } from '../services/storageProvider.js';

export function createCmsPortfolioTrashRouter(options: {
  db: DatabaseSync;
  storage: StorageProvider;
}): Router {
  const router = Router();

  router.get('/portfolio/trash', async (_req, res) => {
    await purgeExpiredTrashItems(options.db, options.storage).catch(() => undefined);
    res.json({ items: listTrashedPortfolioItems(options.db) });
  });

  router.post('/portfolio/:id/restore', async (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }

    const restored = await restorePortfolioItemById(options.db, options.storage, id);
    if (!restored) {
      res.status(404).json({ error: 'Elemento no encontrado en la papelera.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'portfolio.restored',
      targetType: 'portfolio_item',
      targetId: id,
      ipAddress: extractClientIp(req),
    });
    res.json({ item: restored });
  });

  router.delete('/portfolio/:id/purge', async (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }

    const purged = await purgePortfolioItemById(options.db, options.storage, id);
    if (!purged) {
      res.status(404).json({ error: 'Elemento no encontrado.' });
      return;
    }

    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'portfolio.purged',
      targetType: 'portfolio_item',
      targetId: id,
      ipAddress: extractClientIp(req),
    });
    res.json({ ok: true });
  });

  return router;
}
