import { Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types/studio';
import { buildWhatsAppUrl } from '../../utils/format';

interface FounderBioStripProps {
  settings: SiteSettings;
}

export function FounderBioStrip({ settings }: FounderBioStripProps) {
  const founderBio =
    settings.founder_bio ||
    'Productor audiovisual y piloto de drones en Colombia. Dirijo rodajes comerciales, cinematografía aérea FPV y estrategias visuales diseñadas para hoteles, eventos y marcas.';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phoneDisplay = settings.phone_display || '+57 319 231 63 21';
  const fbLabel = settings.facebook_label || 'C.A Producciones';
  const locationLabel = settings.location_label || 'Colombia · Cobertura Nacional';

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hola Carlos, vi tu perfil y showreel en la web y me interesa cotizar una producción audiovisual.',
  );

  return (
    <div className="curatorial-card mt-8 grid grid-cols-1 items-center gap-8 rounded-3xl p-6 sm:p-9 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
          <MapPin className="h-3.5 w-3.5" />
          {locationLabel}
        </p>
        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Cada toma combina precisión técnica y narrativa visual
        </h2>
        <p className="font-editorial mt-3 text-xl italic leading-snug text-slate-200 sm:text-2xl">
          “No grabamos planos sueltos: diseñamos piezas que elevan la autoridad visual de tu
          empresa.”
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{founderBio}</p>
      </div>

      <div className="space-y-3 lg:col-span-5">
        <a
          href={`mailto:${email}`}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-200 transition hover:border-[#38BDF8]/50"
        >
          <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
          <span className="truncate text-[11px] sm:text-xs">{email}</span>
        </a>

        <a
          href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-200 transition hover:border-[#38BDF8]/50"
        >
          <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
          <span className="font-tech">{phoneDisplay}</span>
        </a>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-xs font-semibold text-[#04060A] transition hover:bg-[#7DD3FC]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp directo
          </a>

          <Link
            to="/agendar"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/50"
          >
            Agendar fecha
          </Link>

          {settings.facebook_url && (
            <a
              href={settings.facebook_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/50"
            >
              <Share2 className="h-3.5 w-3.5 text-[#38BDF8]" />
              {fbLabel}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
