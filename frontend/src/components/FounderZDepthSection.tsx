import { useRef } from 'react';
import { Mail, MapPin, MessageCircle, Phone, Share2 } from 'lucide-react';
import type { SiteSettings } from '../types/studio';
import { buildWhatsAppUrl } from '../utils/format';

interface FounderZDepthSectionProps {
  settings: SiteSettings;
}

export function FounderZDepthSection({ settings }: FounderZDepthSectionProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const cutoutRef = useRef<HTMLImageElement>(null);
  const boxRectRef = useRef<DOMRect | null>(null);
  const reducedMotionRef = useRef(false);

  const handleEnter = (event: React.MouseEvent<HTMLDivElement>) => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    boxRectRef.current = event.currentTarget.getBoundingClientRect();
  };

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current) return;
    const rect = boxRectRef.current ?? event.currentTarget.getBoundingClientRect();
    boxRectRef.current = rect;
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    if (backdropRef.current) {
      backdropRef.current.style.transform = `translate3d(${(nx * -14).toFixed(1)}px, ${(ny * -14).toFixed(1)}px, 0) scale(1.06)`;
    }
    if (cutoutRef.current) {
      cutoutRef.current.style.transform = `translate3d(calc(50% + ${(nx * 16).toFixed(1)}px), ${(ny * 10).toFixed(1)}px, 0)`;
    }
  };

  const resetTilt = () => {
    boxRectRef.current = null;
    if (backdropRef.current) {
      backdropRef.current.style.transform = 'translate3d(0px, 0px, 0) scale(1.06)';
    }
    if (cutoutRef.current) {
      cutoutRef.current.style.transform = 'translate3d(50%, 0px, 0)';
    }
  };

  const founderName = settings.founder_name || 'Carlos Eduardo Acosta';
  const founderBio =
    settings.founder_bio ||
    'Productor audiovisual y piloto de drones en Colombia. Dirijo rodajes comerciales, cinematografía aérea y contenido estratégico para marcas y eventos.';
  const email = settings.email || 'acostamedinacarloseduardo@gmail.com';
  const phoneDisplay = settings.phone_display || '+57 319 231 63 21';
  const fbLabel = settings.facebook_label || 'C.A Producciones';
  const locationLabel = settings.location_label || 'Colombia · Cobertura Nacional';

  const whatsappHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hola Carlos, vi tu sitio web y me interesa cotizar una producción audiovisual.',
  );

  return (
    <section
      id="director"
      className="relative z-20 mx-auto max-w-7xl px-6 py-14 sm:py-16"
    >
      <div className="curatorial-card grid grid-cols-1 items-center gap-10 overflow-hidden rounded-3xl p-6 sm:p-10 lg:grid-cols-12">
        {/* Escenario Nano Banana Multi-Capa Z-Depth */}
        <div
          onMouseEnter={handleEnter}
          onMouseMove={handleMove}
          onMouseLeave={resetTilt}
          className="relative h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-[#05080F] lg:col-span-6 sm:h-[480px]"
        >
          {/* Capa 0: Placa aérea nocturna con parallax inverso */}
          <div
            ref={backdropRef}
            aria-hidden="true"
            className="absolute -inset-6 bg-cover bg-center transition-transform duration-300 ease-out"
            style={{
              backgroundImage: "url('/assets/aerial-night-plate.webp')",
              transform: 'translate3d(0px, 0px, 0) scale(1.06)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#04060A] via-[#04060A]/25 to-[#04060A]/55"
          />

          {/* Capa 1: Cutout transparente de Carlos Acosta + Dron */}
          <img
            ref={cutoutRef}
            src="/assets/carlos-drone-cutout.webp"
            alt={`${founderName} sosteniendo dron cinematográfico y control remoto`}
            width={864}
            height={1152}
            decoding="async"
            className="pointer-events-none absolute bottom-0 right-1/2 h-[92%] w-auto max-w-none translate-x-1/2 object-contain transition-transform duration-300 ease-out"
            style={{
              transform: 'translate3d(50%, 0px, 0)',
            }}
          />

          {/* Capa 2: Telemetría HUD sutil sobre el cuadro */}
          <div className="specular-glass absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl px-4 py-2.5">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
                DIRECTOR & PILOTO FPV
              </p>
              <p className="text-sm font-semibold text-white">{founderName}</p>
            </div>
            <span className="font-tech rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 px-3 py-1 text-[11px] text-[#38BDF8]">
              4K · AERIAL
            </span>
          </div>
        </div>

        {/* Columna Editorial de Marca & Contacto Directo */}
        <div className="lg:col-span-6">
          <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            <MapPin className="h-3.5 w-3.5" />
            {locationLabel}
          </p>

          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Cada toma combina precisión técnica y narrativa visual
          </h2>

          <p className="font-editorial mt-4 text-2xl italic leading-snug text-slate-200">
            “No grabamos planos sueltos: diseñamos piezas que elevan la autoridad visual de tu
            empresa.”
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{founderBio}</p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-200 transition hover:border-[#38BDF8]/50 sm:col-span-2"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span className="break-all">{email}</span>
            </a>

            <a
              href={`tel:${phoneDisplay.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-200 transition hover:border-[#38BDF8]/50 sm:col-span-2"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span className="font-tech">{phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#04060A] transition hover:bg-[#7DD3FC]"
            >
              <MessageCircle className="h-4 w-4" />
              Hablar por WhatsApp
            </a>

            {settings.facebook_url && (
              <a
                href={settings.facebook_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-medium text-slate-200 transition hover:border-[#38BDF8]/50"
              >
                <Share2 className="h-3.5 w-3.5 text-[#38BDF8]" />
                Facebook · {fbLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
