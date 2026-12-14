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
    <div className="ca-hang-tag relative flex flex-col items-center">
      <span aria-hidden="true" className="h-3.5 w-[1.5px] bg-[#64533c]" />
      <div className="relative w-[158px] rounded-md border border-[#b49f7b] bg-[#fbf7ec] px-3 pb-2.5 pt-3.5 text-center shadow-[0_10px_22px_rgba(15,18,28,0.22)]">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full border border-[#8e7449] bg-[#0a1222]"
        />

        <p className="font-tech text-[10px] font-bold uppercase tracking-wider text-[#64533c]">
          {showPrice ? 'TARIFA DESDE' : 'SERVICIO A MEDIDA'}
        </p>
        <p className="font-display mt-0.5 text-sm font-extrabold text-[#101726]">
          {priceDisplay}
        </p>

        <Link
          to={`/agendar?service=${encodeURIComponent(serviceSlug)}`}
          className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded bg-[#0a1222] px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#F8FAFC] transition hover:bg-[#173663]"
        >
          <Calendar className="h-3 w-3 text-[#38BDF8]" />
          Agendar / Cotizar
        </Link>

        <button
          type="button"
          onClick={onInspect}
          className="mt-1.5 inline-flex w-full cursor-pointer items-center justify-center gap-1 text-[10px] font-semibold text-[#294c6b] underline-offset-2 transition hover:text-[#0a1222] hover:underline"
        >
          <Eye className="h-3 w-3" />
          Ampliar pieza
        </button>
      </div>
    </div>
  );
}
