import { MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../../utils/assetUrl';

interface FooterCompactStripProps {
  brandName: string;
  locationLabel: string;
  waHref: string;
}

export function FooterCompactStrip({
  brandName,
  locationLabel,
  waHref,
}: FooterCompactStripProps) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <img
          src={assetUrl('/assets/logo-carlos-acosta-sm.webp')}
          alt={brandName}
          width={240}
          height={172}
          loading="lazy"
          className="h-9 w-auto object-contain"
        />
        <div>
          <p className="text-sm font-semibold text-[#F4EFE6]">{brandName}</p>
          <p className="text-xs text-[#9E978B]">{locationLabel}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-5 text-sm font-semibold text-[#0B121B]"
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          to="/agendar"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#F4EFE6]/25 px-5 text-sm font-medium text-[#F4EFE6]"
        >
          Agendar fecha
        </Link>
      </div>
    </div>
  );
}
