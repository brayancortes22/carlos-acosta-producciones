import type { RequestHandler } from 'express';
import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import { extractClientIp, honeypotGuard } from '../middleware/securityWaf.js';
import {
  InvalidBookingInputError,
  SlotConflictError,
  createBookedAppointment,
  getOccupiedSlotsForDate,
} from '../services/appointmentService.js';
import {
  getPublicSiteSettings,
  listPortfolioItems,
  listPublicServices,
} from '../services/catalogService.js';
import { createAppointmentSchema } from '../validators/schemas.js';

export function createPublicRouter(options: {
  db: DatabaseSync;
  bookingLimiter: RequestHandler;
}): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ ok: true, service: 'carlos-acosta-producciones' });
  });

  router.get('/site', (_req, res) => {
    const settings = getPublicSiteSettings(options.db);
    const services = listPublicServices(options.db);
    res.json({ settings, services });
  });

  router.get('/portfolio', (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : undefined;
    const items = listPortfolioItems(options.db, { includeHidden: false, category });
    res.json({ items });
  });

  router.get('/appointments/availability', (req, res) => {
    const date = typeof req.query.date === 'string' ? req.query.date : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      res.status(400).json({ error: 'Parámetro date inválido (YYYY-MM-DD).' });
      return;
    }
    const occupiedSlots = getOccupiedSlotsForDate(options.db, date);
    res.json({ date, occupiedSlots });
  });

  router.post(
    '/appointments',
    options.bookingLimiter,
    honeypotGuard('website_url'),
    (req, res) => {
      const parsed = createAppointmentSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: parsed.error.issues[0]?.message ?? 'Revisa los datos de la solicitud.',
        });
        return;
      }

      try {
        const ipAddress = extractClientIp(req);
        const created = createBookedAppointment(options.db, {
          ...parsed.data,
          ipAddress,
        });
        res.status(201).json({ appointment: created });
      } catch (err) {
        if (err instanceof SlotConflictError) {
          res.status(409).json({ error: err.message });
          return;
        }
        if (err instanceof InvalidBookingInputError) {
          res.status(400).json({ error: err.message });
          return;
        }
        throw err;
      }
    },
  );

  return router;
}
