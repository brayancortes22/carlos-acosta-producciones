import { useState } from 'react';
import { Calendar, CalendarClock, MapPin, MessageCircle } from 'lucide-react';
import {
  TIME_SLOT_LABELS,
  type AppointmentItem,
  type AppointmentStatus,
  type TimeSlot,
} from '../../types/studio';
import { buildWhatsAppUrl } from '../../utils/format';

const STATUSES: AppointmentStatus[] = ['pendiente', 'confirmada', 'completada', 'cancelada'];
const SLOTS: TimeSlot[] = ['manana', 'tarde', 'noche', 'jornada'];

interface AppointmentCardRowProps {
  apt: AppointmentItem;
  onStatusChange: (id: number, status: AppointmentStatus) => Promise<void>;
  onReschedule: (id: number, eventDate: string, timeSlot: TimeSlot) => Promise<void>;
}

export function AppointmentCardRow({
  apt,
  onStatusChange,
  onReschedule,
}: AppointmentCardRowProps) {
  const [editingDate, setEditingDate] = useState(false);
  const [nextDate, setNextDate] = useState(apt.eventDate);
  const [nextSlot, setNextSlot] = useState<TimeSlot>(apt.timeSlot);

  const waHref = buildWhatsAppUrl(
    apt.clientPhone,
    `Hola ${apt.clientName}, te confirma Carlos Acosta Producciones tu reserva (#${apt.id}) para el ${apt.eventDate} (${TIME_SLOT_LABELS[apt.timeSlot]}).`,
  );

  return (
    <div className="curatorial-card rounded-2xl p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="tabular-nums rounded-full bg-[#6FAED4]/15 px-2.5 py-0.5 text-xs font-semibold text-[#6FAED4]">
              #{apt.id}
            </span>
            <h3 className="font-display text-base font-bold text-[#F4EFE6]">{apt.clientName}</h3>
            {apt.companyName && (
              <span className="text-xs text-[#9AA9BD]">({apt.companyName})</span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap gap-4 text-xs text-[#C6D0DF]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#E09F4B]" />
              {apt.eventDate} · {TIME_SLOT_LABELS[apt.timeSlot]}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#6FAED4]" />
              {apt.locationCity}
            </span>
          </div>

          <p className="mt-2 text-xs text-[#9AA9BD]">
            Servicio: <strong className="text-[#F4EFE6]">{apt.serviceSlug}</strong> · Tel:{' '}
            {apt.clientPhone}
            {apt.clientEmail ? ` · Email: ${apt.clientEmail}` : ''}
          </p>

          {apt.notes && (
            <p className="mt-2 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-[#C6D0DF]">
              “{apt.notes}”
            </p>
          )}

          {editingDate && (
            <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-white/15 bg-[#0B121B]/80 p-3">
              <input
                type="date"
                value={nextDate}
                onChange={(e) => setNextDate(e.target.value)}
                className="min-h-[40px] rounded-lg border border-white/15 bg-[#0B121B] px-3 text-xs text-[#F4EFE6]"
              />
              <select
                value={nextSlot}
                onChange={(e) => setNextSlot(e.target.value as TimeSlot)}
                className="min-h-[40px] rounded-lg border border-white/15 bg-[#0B121B] px-3 text-xs text-[#F4EFE6]"
              >
                {SLOTS.map((sl) => (
                  <option key={sl} value={sl}>
                    {TIME_SLOT_LABELS[sl]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={async () => {
                  await onReschedule(apt.id, nextDate, nextSlot);
                  setEditingDate(false);
                }}
                className="min-h-[40px] cursor-pointer rounded-lg bg-[#E09F4B] px-3.5 text-xs font-bold text-[#0B121B]"
              >
                Guardar
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={`Estado cita ${apt.id}`}
            value={apt.status}
            onChange={(e) => onStatusChange(apt.id, e.target.value as AppointmentStatus)}
            className="min-h-[44px] rounded-xl border border-white/15 bg-[#0B121B]/95 px-3 py-2 text-xs text-[#F4EFE6]"
          >
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st.toUpperCase()}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setEditingDate((v) => !v);
              setNextDate(apt.eventDate);
              setNextSlot(apt.timeSlot);
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs text-[#F4EFE6] hover:border-[#6FAED4]"
          >
            <CalendarClock className="h-4 w-4 text-[#6FAED4]" />
            Reprogramar
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#E09F4B]/45 bg-[#E09F4B]/12 px-3.5 py-2 text-xs font-semibold text-[#E09F4B] hover:bg-[#E09F4B] hover:text-[#0B121B]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
