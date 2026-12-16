import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import { recordAudit } from '../services/auditService.js';
import {
  createService,
  deleteServiceById,
  listAdminServices,
  updateServiceById,
} from '../services/catalogService.js';
import { createServiceSchema, serviceUpdateSchema } from '../validators/schemas.js';

export function createCmsServicesRouter(db: DatabaseSync): Router {
  const router = Router();

  router.get('/services', (_req, res) => {
    res.json({ services: listAdminServices(db) });
  });

  router.post('/services', (req: AuthenticatedRequest, res) => {
    const parsed = createServiceSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Datos de servicio inválidos.' });
      return;
    }
    const service = createService(db, parsed.data);
    recordAudit(db, {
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
    if (!deleteServiceById(db, id)) {
      res.status(404).json({ error: 'Servicio no encontrado.' });
      return;
    }
    recordAudit(db, {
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
    const updated = updateServiceById(db, id, parsed.data);
    if (!updated) {
      res.status(404).json({ error: 'Servicio no encontrado.' });
      return;
    }
    recordAudit(db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'service.updated',
      targetType: 'service',
      targetId: id,
      ipAddress: extractClientIp(req),
      meta: parsed.data,
    });
    res.json({ service: updated });
  });

  return router;
}
