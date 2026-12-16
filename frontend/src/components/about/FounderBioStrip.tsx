import { Award, Briefcase, Mail, MapPin, MessageCircle, Phone, Share2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types/studio';
import { buildWhatsAppUrl } from '../../utils/format';

interface FounderBioStripProps {
  settings: SiteSettings;
}

export function FounderBioStrip({ settings }: FounderBioStripProps) {
  const founderBio =
    settings.founder_bio ||
    'Productor audiovisual y piloto de drones en Colombia. Dirijo rodajes comerciales, cinematografía aérea y estrategias visuales diseñadas para hoteles, eventos y marcas.';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phoneDisplay = settings.phone_display || '+57 319 231 63 21';
  const fbLabel = settings.facebook_label || 'C.A Producciones';
  const locationLabel = settings.location_label || 'Colombia · Cobertura Nacional';
  const yearsExp = settings.years_experience?.trim() || '8+';
  const uaeacLicense = settings.uaeac_license?.trim();
  const featuredClients =
    settings.featured_clients?.trim() ||
    'Hacienda El Mirador · Origen Café Especial · Constructora Altura S.A.S.';

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hola Carlos, vi tu perfil y showreel en la web y me interesa cotizar una producción audiovisual.',
  );

  return (
    <div className="curatorial-card mt-8 space-y-6 rounded-3xl p-6 sm:p-9">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E09F4B]">
            <MapPin className="h-3.5 w-3.5" />
            {locationLabel}
          </p>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-3xl">
            Cada toma combina precisión técnica y narrativa visual
          </h2>
          <p className="mt-3 text-base font-medium leading-relaxed text-[#E2E8F0]">
            “No grabamos planos sueltos: diseñamos piezas que elevan la autoridad visual de tu
            empresa.”
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#C6D0DF]">{founderBio}</p>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <a
            href={`mailto:${email}`}
            className="flex min-h-[44px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-[#E2E8F0] transition hover:border-[#6FAED4]/60"
          >
            <Mail className="h-4 w-4 shrink-0 text-[#6FAED4]" />
            <span className="truncate text-xs">{email}</span>
          </a>

          <a
            href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
            className="flex min-h-[44px] items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-[#E2E8F0] transition hover:border-[#6FAED4]/60"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#6FAED4]" />
            <span className="tabular-nums font-medium">{phoneDisplay}</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-xs font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp directo
            </a>

            <Link
              to="/agendar"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-[#F4EFE6] transition hover:border-[#6FAED4]"
            >
              Agendar fecha
            </Link>

            {settings.facebook_url && (
              <a
                href={settings.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-xs font-medium text-[#C6D0DF] transition hover:border-[#6FAED4] hover:text-[#F4EFE6]"
              >
                <Share2 className="h-3.5 w-3.5 text-[#6FAED4]" />
                {fbLabel}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Respaldo profesional y clientes verificados (editable en CMS) */}
      <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#0B121B]/65 p-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#E09F4B]">
            <Award className="h-4 w-4" />
            Experiencia comprobada
          </p>
          <p className="font-display tabular-nums mt-1.5 text-lg font-bold text-[#F4EFE6]">
            {yearsExp} años en rodaje comercial
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B121B]/65 p-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#6FAED4]">
            <ShieldCheck className="h-4 w-4" />
            Operación aérea segura
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#F4EFE6]">
            {uaeacLicense
              ? `Registro UAEAC: ${uaeacLicense}`
              : 'Vuelos planificados según normativa aeronáutica y póliza de responsabilidad'}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0B121B]/65 p-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#8EA382]">
            <Briefcase className="h-4 w-4" />
            Marcas y locaciones
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#C6D0DF]">{featuredClients}</p>
        </div>
      </div>
    </div>
  );
}
