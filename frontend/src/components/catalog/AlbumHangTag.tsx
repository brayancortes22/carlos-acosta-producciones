import { Calendar, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '../../types/studio';
import { formatCopPrice } from '../../utils/format';

interface AlbumHangTagProps {
  matchingService?: ServiceItem;
  onInspect: () => void;
}

export function AlbumHangTag({ matchingService, onInspect }: AlbumHangTagProps) {
  const showPrice =
    matchingService && matchingService.showPrice && matchingService.priceCop !== null;
  const priceDisplay = showPrice
    ? formatCopPrice(matchingService.priceCop)
    : matchingService?.priceLabel || 'Cotizar proyecto';
  const serviceSlug = matchingService?.slug || 'filmacion-drones';

  return (
    <div className="ca-hang-tag relative flex shrink-0 flex-col items-stretch sm:items-center">
      <span aria-hidden="true" className="hidden h-3 w-[1.5px] bg-[#64533c] sm:block" />
      <div className="relative flex w-full flex-col gap-2 rounded-xl border border-[#b49f7b] bg-[#fbf7ec] p-3 text-left shadow-[0_8px_20px_rgba(11,18,27,0.16)] sm:w-[172px] sm:pt-3.5 sm:text-center">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1.5 hidden h-2 w-2 -translate-x-1/2 rounded-full border border-[#8e7449] bg-[#0B121B] sm:block"
        />

        <div className="flex items-baseline justify-between gap-2 sm:block">
          <p className="text-[11px] font-semibold text-[#5E4F38]">
            {showPrice ? 'Tarifa base desde' : 'Producción a medida'}
          </p>
          <p className="font-display tabular-nums text-sm font-extrabold text-[#101726]">
            {priceDisplay}
          </p>
        </div>

        <div className="flex gap-2 sm:flex-col">
          <Link
            to={`/agendar?service=${encodeURIComponent(serviceSlug)}`}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0B121B] px-3 py-2 text-xs font-semibold text-[#F4EFE6] transition hover:bg-[#19283B]"
          >
            <Calendar className="h-3.5 w-3.5 text-[#E09F4B]" />
            Cotizar
          </Link>

          <button
            type="button"
            onClick={onInspect}
            className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg border border-[#b9ab90] bg-white/70 px-3 py-2 text-xs font-semibold text-[#1B344D] transition hover:bg-white"
          >
            <Eye className="h-3.5 w-3.5" />
            Ampliar
          </button>
        </div>
      </div>
    </div>
  );
}
