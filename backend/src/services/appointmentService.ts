import type { DatabaseSync } from 'node:sqlite';
import type {
  AppointmentRecord,
  AppointmentStatus,
  TimeSlot,
} from '../types/domain.js';
import {
  hasSlotClash,
  InvalidBookingInputError,
  mapAppointment,
  SlotConflictError,
  type RawAppointmentRow,
} from './appointmentHelpers.js';
import { recordAudit } from './auditService.js';

export { InvalidBookingInputError, SlotConflictError };

export function getOccupiedSlotsForDate(
  db: DatabaseSync,
  eventDate: string,
  excludeId?: number,
): TimeSlot[] {
  const rows = (
    excludeId
      ? db
          .prepare(
            "SELECT time_slot FROM appointments WHERE event_date = ? AND id != ? AND status IN ('pendiente', 'confirmada')",
          )
          .all(eventDate, excludeId)
      : db
          .prepare(
            "SELECT time_slot FROM appointments WHERE event_date = ? AND status IN ('pendiente', 'confirmada')",
          )
          .all(eventDate)
  ) as Array<{ time_slot: TimeSlot }>;
  return rows.map((r) => r.time_slot);
}

export function createBookedAppointment(
  db: DatabaseSync,
  input: {
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    companyName?: string | null;
    serviceSlug: string;
    eventDate: string;
    timeSlot: TimeSlot;
    locationCity: string;
    budgetRange?: string | null;
    notes?: string | null;
    ipAddress: string;
  },
): AppointmentRecord {
  const today = new Date().toISOString().slice(0, 10);
  if (input.eventDate < today) {
    throw new InvalidBookingInputError('La fecha seleccionada no puede estar en el pasado.');
  }

  const serviceExists = db
    .prepare('SELECT id FROM services WHERE slug = ? AND active = 1')
    .get(input.serviceSlug) as { id: number } | undefined;
  if (!serviceExists) {
    throw new InvalidBookingInputError('El servicio seleccionado no está disponible.');
  }

  db.exec('BEGIN IMMEDIATE');
  try {
    const activeSlots = getOccupiedSlotsForDate(db, input.eventDate);
    if (hasSlotClash(activeSlots, input.timeSlot)) {
      throw new SlotConflictError(
        'Ese bloque horario ya tiene una reserva activa. Selecciona otra franja o fecha.',
      );
    }

    const acceptedAt = new Date().toISOString();
    const insertRes = db
      .prepare(`
        INSERT INTO appointments (
          client_name, client_email, client_phone, company_name, service_slug,
          event_date, time_slot, location_city, budget_range, notes, status,
          consent_accepted_at, consent_ip
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pendiente', ?, ?)
      `)
      .run(
        input.clientName,
        input.clientEmail.toLowerCase(),
        input.clientPhone,
        input.companyName ?? null,
        input.serviceSlug,
        input.eventDate,
        input.timeSlot,
        input.locationCity,
        input.budgetRange ?? null,
        input.notes ?? null,
        acceptedAt,
        input.ipAddress,
      );

    const insertedId = Number(insertRes.lastInsertRowid);
    recordAudit(db, {
      actor: input.clientEmail ? input.clientEmail.toLowerCase() : input.clientPhone,
      action: 'appointment.created',
      targetType: 'appointment',
      targetId: insertedId,
      ipAddress: input.ipAddress,
      meta: { serviceSlug: input.serviceSlug, eventDate: input.eventDate, timeSlot: input.timeSlot },
    });

    db.exec('COMMIT');
    const row = db
      .prepare('SELECT * FROM appointments WHERE id = ?')
      .get(insertedId) as unknown as RawAppointmentRow;
    return mapAppointment(row);
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

export function listAppointments(
  db: DatabaseSync,
  statusFilter?: string,
): AppointmentRecord[] {
  const hasFilter = Boolean(statusFilter && statusFilter !== 'all');
  const query = hasFilter
    ? 'SELECT * FROM appointments WHERE status = ? ORDER BY event_date ASC, created_at DESC'
    : 'SELECT * FROM appointments ORDER BY event_date ASC, created_at DESC';
  const rows = (
    hasFilter ? db.prepare(query).all(statusFilter!) : db.prepare(query).all()
  ) as unknown as RawAppointmentRow[];
  return rows.map(mapAppointment);
}

export function updateAppointmentStatus(
  db: DatabaseSync,
  id: number,
  status: AppointmentStatus,
): AppointmentRecord | null {
  return updateAppointmentDetails(db, id, { status });
}

export function updateAppointmentDetails(
  db: DatabaseSync,
  id: number,
  patch: Partial<{
    status: AppointmentStatus;
    eventDate: string;
    timeSlot: TimeSlot;
    notes: string | null;
  }>,
): AppointmentRecord | null {
  const existing = db
    .prepare('SELECT * FROM appointments WHERE id = ?')
    .get(id) as unknown as RawAppointmentRow | undefined;
  if (!existing) return null;

  const nextStatus = patch.status ?? existing.status;
  const nextDate = patch.eventDate ?? existing.event_date;
  const nextSlot = patch.timeSlot ?? existing.time_slot;
  const nextNotes = patch.notes !== undefined ? patch.notes : existing.notes;

  if (nextStatus === 'pendiente' || nextStatus === 'confirmada') {
    const activeSlots = getOccupiedSlotsForDate(db, nextDate, id);
    if (hasSlotClash(activeSlots, nextSlot)) {
      throw new SlotConflictError(
        'La nueva franja ya tiene otra reserva activa en esa fecha.',
      );
    }
  }

  db.prepare(
    'UPDATE appointments SET status = ?, event_date = ?, time_slot = ?, notes = ? WHERE id = ?',
  ).run(nextStatus, nextDate, nextSlot, nextNotes, id);

  const row = db
    .prepare('SELECT * FROM appointments WHERE id = ?')
    .get(id) as unknown as RawAppointmentRow;
  return mapAppointment(row);
}
