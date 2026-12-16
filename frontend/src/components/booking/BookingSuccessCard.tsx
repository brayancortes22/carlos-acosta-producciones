import { CheckCircle2, MessageCircle } from 'lucide-react';
import { TIME_SLOT_LABELS, type AppointmentItem } from '../../types/studio';

interface BookingSuccessCardProps {
  booked: AppointmentItem;
  whatsappConfirmUrl: string;
  onBookAnother: () => void;
}

export function BookingSuccessCard({
  booked,
  whatsappConfirmUrl,
  onBookAnother,
}: BookingSuccessCardProps) {
  return (
    <div className="rounded-2xl border border-emerald-400/35 bg-emerald-950/25 p-6 text-[#F4EFE6]">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="h-7 w-7 shrink-0 text-emerald-400" />
        <div>
          <h3 className="font-display tabular-nums text-xl font-bold">
            Solicitud registrada (#{booked.id})
          </h3>
          <p className="text-sm text-[#C6D0DF]">
            Bloque reservado para {booked.eventDate} · {TIME_SLOT_LABELS[booked.timeSlot]}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={whatsappConfirmUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-6 py-3 text-sm font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
        >
          <MessageCircle className="h-4 w-4" />
          Confirmar por WhatsApp
        </a>
        <button
          type="button"
          onClick={onBookAnother}
          className="min-h-[44px] cursor-pointer rounded-full border border-white/20 px-5 py-3 text-sm text-[#F4EFE6] transition hover:border-white/45"
        >
          Agendar otra fecha
        </button>
      </div>
    </div>
  );
}
