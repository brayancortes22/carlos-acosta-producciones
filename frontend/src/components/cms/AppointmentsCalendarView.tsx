import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TIME_SLOT_LABELS, type AppointmentItem } from '../../types/studio';

interface AppointmentsCalendarViewProps {
  appointments: AppointmentItem[];
  onSelectDayDate?: (isoDate: string) => void;
}

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export function AppointmentsCalendarView({
  appointments,
  onSelectDayDate,
}: AppointmentsCalendarViewProps) {
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthLabel = cursor.toLocaleDateString('es-CO', {
    month: 'long',
    year: 'numeric',
  });

  const firstDayOffset = (cursor.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;

  const cells: Array<number | null> = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const grouped = new Map<string, AppointmentItem[]>();
  for (const apt of appointments) {
    if (!apt.eventDate.startsWith(monthPrefix)) continue;
    const list = grouped.get(apt.eventDate) ?? [];
    list.push(apt);
    grouped.set(apt.eventDate, list);
  }

  return (
    <div className="curatorial-card rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold capitalize text-[#F4EFE6]">
          {monthLabel}
        </h3>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Mes anterior"
            onClick={() => setCursor(new Date(year, month - 1, 1))}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0B121B] text-[#F4EFE6] hover:border-[#E09F4B]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Mes siguiente"
            onClick={() => setCursor(new Date(year, month + 1, 1))}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0B121B] text-[#F4EFE6] hover:border-[#E09F4B]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-[#9AA9BD]">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1.5">
            {d}
          </div>
        ))}
      </div>

      <div className="mt-1 grid grid-cols-7 gap-1.5">
        {cells.map((day, idx) => {
          if (day === null) {
            return <div key={`empty-${idx}`} className="min-h-[68px] rounded-xl bg-white/[0.01]" />;
          }
          const isoDate = `${monthPrefix}-${String(day).padStart(2, '0')}`;
          const dayItems = grouped.get(isoDate) ?? [];
          return (
            <button
              key={isoDate}
              type="button"
              onClick={() => onSelectDayDate?.(isoDate)}
              className={`flex min-h-[68px] cursor-pointer flex-col items-start justify-between rounded-xl border p-2 text-left transition ${
                dayItems.length > 0
                  ? 'border-[#E09F4B]/50 bg-[#E09F4B]/10 hover:bg-[#E09F4B]/20'
                  : 'border-white/10 bg-[#0B121B]/70 hover:border-white/25'
              }`}
            >
              <span className="tabular-nums text-xs font-bold text-[#F4EFE6]">{day}</span>
              <div className="w-full space-y-0.5">
                {dayItems.slice(0, 2).map((item) => (
                  <p
                    key={item.id}
                    title={`${item.clientName} · ${TIME_SLOT_LABELS[item.timeSlot]}`}
                    className={`truncate rounded px-1 py-0.5 text-[10px] font-medium ${
                      item.status === 'confirmada'
                        ? 'bg-emerald-500/25 text-emerald-200'
                        : item.status === 'cancelada'
                          ? 'bg-rose-500/25 text-rose-200'
                          : 'bg-[#6FAED4]/25 text-[#F4EFE6]'
                    }`}
                  >
                    {item.clientName}
                  </p>
                ))}
                {dayItems.length > 2 && (
                  <p className="text-[10px] text-[#E09F4B]">+{dayItems.length - 2} más</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
