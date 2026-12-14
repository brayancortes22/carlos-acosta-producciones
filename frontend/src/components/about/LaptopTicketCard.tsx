import type { DiveCaseItem } from './aboutCases';

interface LaptopTicketCardProps {
  caseItem: DiveCaseItem;
  leaving?: boolean;
}

export function LaptopTicketCard({
  caseItem,
  leaving = false,
}: LaptopTicketCardProps) {
  return (
    <article
      key={caseItem.id}
      className={`relative w-full max-w-[348px] rounded-[6px] bg-[#F8FAFC] px-10 pb-6 pt-8 text-[#0D0F0E] shadow-[0_18px_40px_rgba(0,0,0,0.42)] ${
        leaving ? 'ca-ticket-leave' : 'ca-ticket-drop'
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute left-3 top-3 h-4 w-4 rounded-full bg-[#070D1A] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />
      <span
        aria-hidden="true"
        className="absolute right-3 top-3 h-4 w-4 rounded-full bg-[#070D1A] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 h-4 w-4 rounded-full bg-[#070D1A] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 h-4 w-4 rounded-full bg-[#070D1A] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />

      <h3 className="ca-dive-ticket-title text-2xl uppercase text-[#0D0F0E] sm:text-3xl">
        {caseItem.title}
      </h3>

      <div className="mt-2.5 space-y-1 text-right text-[11px] font-bold tracking-[0.04em] text-[#1E293B]">
        {caseItem.ticketRows.map((row) => (
          <div key={row} className="border-b-[1.5px] border-dotted border-[#334155]/60 pb-1">
            {row}
          </div>
        ))}
      </div>
    </article>
  );
}
