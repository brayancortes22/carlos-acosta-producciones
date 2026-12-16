import { Clock } from 'lucide-react';
import { TIME_SLOT_LABELS, type TimeSlot } from '../../types/studio';

const SLOTS: TimeSlot[] = ['manana', 'tarde', 'noche', 'jornada'];

interface BookingSlotSelectorProps {
  selected: TimeSlot;
  isSlotBlocked: (slot: TimeSlot) => boolean;
  onSelect: (slot: TimeSlot) => void;
}

export function BookingSlotSelector({
  selected,
  isSlotBlocked,
  onSelect,
}: BookingSlotSelectorProps) {
  return (
    <div>
      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-[#F4EFE6]">
        <Clock className="h-4 w-4 text-[#6FAED4]" />
        Franja horaria *
      </span>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {SLOTS.map((slot) => {
          const blocked = isSlotBlocked(slot);
          const active = selected === slot && !blocked;
          return (
            <button
              key={slot}
              type="button"
              disabled={blocked}
              onClick={() => onSelect(slot)}
              className={`min-h-[44px] cursor-pointer rounded-xl border px-4 py-3 text-left text-xs transition ${
                blocked
                  ? 'cursor-not-allowed border-white/5 bg-white/[0.02] text-[#64748B] line-through'
                  : active
                    ? 'border-[#E09F4B] bg-[#E09F4B]/18 text-[#F4EFE6]'
                    : 'border-white/15 bg-[#0B121B]/80 text-[#C6D0DF] hover:border-[#6FAED4]/60'
              }`}
            >
              <span className="block font-semibold">{TIME_SLOT_LABELS[slot]}</span>
              {blocked && (
                <span className="mt-0.5 block text-[11px] text-rose-300">Horario ocupado</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
