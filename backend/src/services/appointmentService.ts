import type { DatabaseSync } from 'node:sqlite';
import type {
  AppointmentRecord,
  AppointmentStatus,
  TimeSlot,
} from '../types/domain.js';
import { recordAudit } from './auditService.js';

export class SlotConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SlotConflictError';
  }
}

export class InvalidBookingInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidBookingInputError';
  }
}

interface RawAppointmentRow {
  id: number;
  client_name: string;
  client_email: string;
  client_phone: string;
  company_name: string | null;
  service_slug: string;
  event_date: string;
  time_slot: TimeSlot;
  location_city: string;
  budget_range: string | null;
  notes: string | null;
  status: AppointmentStatus;
  consent_accepted_at: string;
  created_at: string;
}

function mapAppointment(row: RawAppointmentRow): AppointmentRecord {
  return {
    id: row.id,
    clientName: row.client_name,
    clientEmail: row.client_email,
    clientPhone: row.client_phone,
    companyName: row.company_name,
    serviceSlug: row.service_slug,
    eventDate: row.event_date,
    timeSlot: row.time_slot,
    locationCity: row.location_city,
    budgetRange: row.budget_range,
    notes: row.notes,
    status: row.status,
    consentAcceptedAt: row.consent_accepted_at,
    createdAt: row.created_at,
  };
}

export function getOccupiedSlotsForDate(
  db: DatabaseSync,
  eventDate: string,
): TimeSlot[] {
  const rows = db
    .prepare(
      "SELECT time_slot FROM appointments WHERE event_date = ? AND status IN ('pendiente', 'confirmada')",
    )
    .all(eventDate) as Array<{ time_slot: TimeSlot }>;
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
    const hasConflict =
      activeSlots.includes(input.timeSlot) ||
      activeSlots.includes('jornada') ||
      (input.timeSlot === 'jornada' && activeSlots.length > 0);

    if (hasConflict) {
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
      actor: input.clientEmail.toLowerCase(),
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
  const existing = db.prepare('SELECT id FROM appointments WHERE id = ?').get(id) as
    | { id: number }
    | undefined;
  if (!existing) return null;

  db.prepare('UPDATE appointments SET status = ? WHERE id = ?').run(status, id);
  const row = db
    .prepare('SELECT * FROM appointments WHERE id = ?')
    .get(id) as unknown as RawAppointmentRow;
  return mapAppointment(row);
}
