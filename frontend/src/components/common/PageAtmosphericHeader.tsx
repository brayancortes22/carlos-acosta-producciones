import type { ReactNode } from 'react';

interface PageAtmosphericHeaderProps {
  stageNumber: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  actions?: ReactNode;
}

export function PageAtmosphericHeader({
  stageNumber,
  eyebrow,
  title,
  accentWord,
  subtitle,
  actions,
}: PageAtmosphericHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/15 bg-[#0C172E] pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.16),transparent_58%),radial-gradient(ellipse_at_bottom_left,rgba(245,158,11,0.08),transparent_50%)]"
      />

      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute right-6 top-20 select-none text-[7rem] font-extrabold leading-none text-white/[0.03] sm:right-12 sm:text-[11rem]"
      >
        {stageNumber}
      </span>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <span className="font-tech inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#38BDF8]">
          {eyebrow}
        </span>

        <h1 className="font-display mt-5 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}{' '}
          {accentWord && (
            <span className="font-editorial font-medium italic text-[#38BDF8]">
              {accentWord}
            </span>
          )}
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {subtitle}
        </p>

        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </div>
    </section>
  );
}
