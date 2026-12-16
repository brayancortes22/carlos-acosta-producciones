import type { ReactNode } from 'react';

interface PageAtmosphericHeaderProps {
  stageNumber?: string;
  eyebrow?: string;
  title: string;
  accentWord?: string;
  subtitle: string;
  compact?: boolean;
  actions?: ReactNode;
}

export function PageAtmosphericHeader({
  eyebrow,
  title,
  accentWord,
  subtitle,
  compact = false,
  actions,
}: PageAtmosphericHeaderProps) {
  return (
    <section
      className={`relative border-b border-[#F4EFE6]/10 bg-[#0E1621] ${
        compact ? 'pb-5 pt-20 sm:pb-7 sm:pt-24' : 'pb-10 pt-28 sm:pb-12 sm:pt-32'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E09F4B]">
              {eyebrow}
            </p>
          )}
          <h1
            className={`font-display mt-1 font-bold tracking-tight text-[#F4EFE6] ${
              compact ? 'text-2xl sm:text-4xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            {title}
            {accentWord ? ` ${accentWord}` : ''}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#D4CDC2] sm:text-base">{subtitle}</p>
        </div>

        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </section>
  );
}
