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
      className={`relative w-full max-w-[348px] rounded-[6px] bg-[#F4EFE6] px-10 pb-6 pt-8 text-[#0B121B] shadow-[0_18px_40px_rgba(0,0,0,0.42)] ${
        leaving ? 'ca-ticket-leave' : 'ca-ticket-drop'
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute left-3 top-3 h-4 w-4 rounded-full bg-[#0B121B] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />
      <span
        aria-hidden="true"
        className="absolute right-3 top-3 h-4 w-4 rounded-full bg-[#0B121B] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 h-4 w-4 rounded-full bg-[#0B121B] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 h-4 w-4 rounded-full bg-[#0B121B] shadow-[inset_0_2px_3px_rgba(0,0,0,0.45)]"
      />

      <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B121B] sm:text-3xl">
        {caseItem.title}
      </h3>

      <div className="mt-2.5 space-y-1 text-right text-xs font-bold tracking-wide text-[#1E293B]">
        {caseItem.ticketRows.map((row) => (
          <div key={row} className="border-b-[1.5px] border-dotted border-[#334155]/60 pb-1">
            {row}
          </div>
        ))}
      </div>
    </article>
  );
}
