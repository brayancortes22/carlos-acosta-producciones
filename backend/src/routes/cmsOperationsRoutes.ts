import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import {
  listAppointments,
  SlotConflictError,
  updateAppointmentDetails,
  updateAppointmentStatus,
} from '../services/appointmentService.js';
import { recordAudit } from '../services/auditService.js';
import { buildStudioBackupZip, computeStorageStats } from '../services/backupService.js';
import { getPublicSiteSettings, updateSiteSettings } from '../services/catalogService.js';
import {
  updateAppointmentDetailsSchema,
  updateAppointmentStatusSchema,
  updateSettingsSchema,
} from '../validators/schemas.js';

export function createCmsOperationsRouter(options: {
  db: DatabaseSync;
  config: AppConfig;
}): Router {
  const router = Router();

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

  router.patch('/appointments/:id', (req: AuthenticatedRequest, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'ID inválido.' });
      return;
    }
    const parsed = updateAppointmentDetailsSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Datos inválidos.' });
      return;
    }
    try {
      const updated = updateAppointmentDetails(options.db, id, parsed.data);
      if (!updated) {
        res.status(404).json({ error: 'Cita no encontrada.' });
        return;
      }
      recordAudit(options.db, {
        actor: req.authSession?.email ?? 'admin',
        action: 'appointment.updated',
        targetType: 'appointment',
        targetId: id,
        ipAddress: extractClientIp(req),
        meta: parsed.data,
      });
      res.json({ appointment: updated });
    } catch (err) {
      if (err instanceof SlotConflictError) {
        res.status(409).json({ error: err.message });
        return;
      }
      throw err;
    }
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

  router.get('/storage', async (_req, res) => {
    res.json(await computeStorageStats(options.db, options.config));
  });

  router.get('/backup', async (req: AuthenticatedRequest, res) => {
    const zipBuffer = await buildStudioBackupZip(options.db, options.config);
    const stamp = new Date().toISOString().slice(0, 10);
    recordAudit(options.db, {
      actor: req.authSession?.email ?? 'admin',
      action: 'backup.downloaded',
      targetType: 'system',
      ipAddress: extractClientIp(req),
    });
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="carlos-acosta-respaldo-${stamp}.zip"`);
    res.send(zipBuffer);
  });

  return router;
}
