import { memo } from 'react';

const MARQUEE_ITEMS = [
  'FILMACIONES 4K',
  'DRONES FPV & CINEMA',
  'FOTOGRAFÍA EDITORIAL',
  'CAMPAÑAS PUBLICITARIAS',
  'COBERTURA DE EVENTOS',
  'MARKETING DIGITAL',
  'COLOR GRADING PRO',
];

export const StudioMarqueeBanner = memo(function StudioMarqueeBanner() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative z-20 overflow-hidden border-y border-sky-400/20 bg-[#101D36] py-3.5"
    >
      <div className="animate-studio-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="font-tech inline-flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.26em] text-sky-200"
          >
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
          </span>
        ))}
      </div>
    </div>
  );
});
