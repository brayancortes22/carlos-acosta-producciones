import { memo } from 'react';
import { assetUrl } from '../../utils/assetUrl';

interface StudioLogoLoaderProps {
  message?: string;
  subtitle?: string;
  compact?: boolean;
}

export const StudioLogoLoader = memo(function StudioLogoLoader({
  message = 'Cargando vista…',
  subtitle = 'C.A PRODUCCIONES',
  compact = false,
}: StudioLogoLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center gap-4 px-6 text-center ${
        compact ? 'min-h-[260px] py-10' : 'min-h-[65vh] py-16'
      }`}
    >
      <div className="relative flex h-28 w-28 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-[#38BDF8]/20" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#38BDF8] border-r-amber-300/80" />
        <span className="absolute inset-2.5 animate-pulse rounded-full bg-[#38BDF8]/10 blur-md" />
        <img
          src={assetUrl('/assets/logo-carlos-acosta.webp')}
          alt="Carlos Acosta Producciones"
          width={912}
          height={653}
          className="relative z-10 h-14 w-auto object-contain px-2 drop-shadow-[0_0_20px_rgba(56,189,248,0.42)]"
        />
      </div>

      <div className="space-y-1">
        <p className="font-tech text-[11px] uppercase tracking-[0.26em] text-[#38BDF8]">
          {subtitle}
        </p>
        <p className="text-sm font-medium text-slate-300">{message}</p>
      </div>
    </div>
  );
});
