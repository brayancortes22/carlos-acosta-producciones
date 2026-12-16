import { useState } from 'react';
import { Calendar, List } from 'lucide-react';
import { updateAppointmentDetails, updateAppointmentStatus } from '../../api/client';
import type {
  AppointmentItem,
  AppointmentStatus,
  TimeSlot,
} from '../../types/studio';
import { AppointmentCardRow } from './AppointmentCardRow';
import { AppointmentsCalendarView } from './AppointmentsCalendarView';

interface AppointmentsManagerProps {
  appointments: AppointmentItem[];
  onRefresh: () => Promise<void>;
}

export function AppointmentsManager({
  appointments,
  onRefresh,
}: AppointmentsManagerProps) {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [dateFilter, setDateFilter] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const visibleAppointments = dateFilter
    ? appointments.filter((a) => a.eventDate === dateFilter)
    : appointments;

  const handleStatusChange = async (id: number, status: AppointmentStatus) => {
    setFeedback(null);
    await updateAppointmentStatus(id, status);
    await onRefresh();
  };

  const handleReschedule = async (
    id: number,
    eventDate: string,
    timeSlot: TimeSlot,
  ) => {
    setFeedback(null);
    try {
      await updateAppointmentDetails(id, { eventDate, timeSlot });
      await onRefresh();
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : 'No se pudo reprogramar el horario.',
      );
      throw err;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode('list')}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
            viewMode === 'list'
              ? 'bg-[#E09F4B] text-[#0B121B]'
              : 'border border-white/15 bg-white/[0.04] text-[#C6D0DF]'
          }`}
        >
          <List className="h-4 w-4" /> Lista ({appointments.length})
        </button>
        <button
          type="button"
          onClick={() => setViewMode('calendar')}
          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
            viewMode === 'calendar'
              ? 'bg-[#E09F4B] text-[#0B121B]'
              : 'border border-white/15 bg-white/[0.04] text-[#C6D0DF]'
          }`}
        >
          <Calendar className="h-4 w-4" /> Calendario mensual
        </button>
        {dateFilter && (
          <button
            type="button"
            onClick={() => setDateFilter('')}
            className="min-h-[44px] cursor-pointer rounded-full border border-[#6FAED4]/45 px-3.5 py-2 text-xs text-[#6FAED4]"
          >
            Ver todas ({dateFilter}) ×
          </button>
        )}
      </div>

      {feedback && (
        <p
          role="alert"
          className="rounded-xl border border-rose-500/40 bg-rose-950/35 px-4 py-3 text-xs text-rose-200"
        >
          {feedback}
        </p>
      )}

      {viewMode === 'calendar' && (
        <AppointmentsCalendarView
          appointments={appointments}
          onSelectDayDate={(iso) => {
            setDateFilter(iso);
            setViewMode('list');
          }}
        />
      )}

      {visibleAppointments.length === 0 ? (
        <div className="curatorial-card rounded-2xl p-10 text-center text-sm text-[#9AA9BD]">
          No hay citas registradas para este filtro.
        </div>
      ) : (
        visibleAppointments.map((apt) => (
          <AppointmentCardRow
            key={apt.id}
            apt={apt}
            onStatusChange={handleStatusChange}
            onReschedule={handleReschedule}
          />
        ))
      )}
    </div>
  );
}
