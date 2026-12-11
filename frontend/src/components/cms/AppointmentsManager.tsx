import { Calendar, MapPin, MessageCircle } from 'lucide-react';
import { updateAppointmentStatus } from '../../api/client';
import {
  TIME_SLOT_LABELS,
  type AppointmentItem,
  type AppointmentStatus,
} from '../../types/studio';
import { buildWhatsAppUrl } from '../../utils/format';

interface AppointmentsManagerProps {
  appointments: AppointmentItem[];
  onRefresh: () => Promise<void>;
}

const STATUSES: AppointmentStatus[] = ['pendiente', 'confirmada', 'completada', 'cancelada'];

export function AppointmentsManager({
  appointments,
  onRefresh,
}: AppointmentsManagerProps) {
  const handleStatusChange = async (id: number, status: AppointmentStatus) => {
    await updateAppointmentStatus(id, status);
    await onRefresh();
  };

  if (appointments.length === 0) {
    return (
      <div className="curatorial-card rounded-2xl p-10 text-center text-sm text-slate-400">
        Aún no hay citas agendadas desde el formulario web.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((apt) => {
        const waHref = buildWhatsAppUrl(
          apt.clientPhone,
          `Hola ${apt.clientName}, te escribe Carlos Acosta Producciones respecto a tu reserva (#${apt.id}) del ${apt.eventDate}.`,
        );

        return (
          <div key={apt.id} className="curatorial-card rounded-2xl p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-tech rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 text-xs text-[#38BDF8]">
                    #{apt.id}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {apt.clientName}
                  </h3>
                  {apt.companyName && (
                    <span className="text-xs text-slate-400">({apt.companyName})</span>
                  )}
                </div>

                <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#38BDF8]" />
                    {apt.eventDate} · {TIME_SLOT_LABELS[apt.timeSlot]}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                    {apt.locationCity}
                  </span>
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  Servicio: <strong className="text-slate-200">{apt.serviceSlug}</strong> · Tel:{' '}
                  {apt.clientPhone} · Email: {apt.clientEmail}
                </p>

                {apt.notes && (
                  <p className="mt-2 rounded-lg bg-white/[0.03] px-3 py-2 text-xs text-slate-300">
                    “{apt.notes}”
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  aria-label={`Estado cita ${apt.id}`}
                  value={apt.status}
                  onChange={(e) =>
                    handleStatusChange(apt.id, e.target.value as AppointmentStatus)
                  }
                  className="rounded-xl border border-white/15 bg-[#04060A]/90 px-3 py-2 text-xs text-white"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st.toUpperCase()}
                    </option>
                  ))}
                </select>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-3 py-2 text-xs font-medium text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04060A]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
