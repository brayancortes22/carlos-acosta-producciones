import type {
  AppointmentRecord,
  AppointmentStatus,
  TimeSlot,
} from '../types/domain.js';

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

export interface RawAppointmentRow {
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

export function mapAppointment(row: RawAppointmentRow): AppointmentRecord {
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

export function hasSlotClash(activeSlots: TimeSlot[], targetSlot: TimeSlot): boolean {
  return (
    activeSlots.includes(targetSlot) ||
    activeSlots.includes('jornada') ||
    (targetSlot === 'jornada' && activeSlots.length > 0)
  );
}
