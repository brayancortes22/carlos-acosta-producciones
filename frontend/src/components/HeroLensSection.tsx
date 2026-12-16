import { memo, useEffect, useState } from 'react';
import { ArrowRight, Calendar, MessageCircle, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { buildWhatsAppUrl } from '../utils/format';

interface HeroLensSectionProps {
  settings: SiteSettings;
}

export const HeroLensSection = memo(function HeroLensSection({ settings }: HeroLensSectionProps) {
  const [allowVideo, setAllowVideo] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduced || conn?.saveData) return;

    // Permite que el poster LCP pinte al instante antes de iniciar streaming del showreel
    const id = window.setTimeout(() => setAllowVideo(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  const title =
    settings.hero_title || 'Producción audiovisual, drones 4K y fotografía comercial en Colombia';
  const subtitle =
    settings.hero_subtitle ||
    'Grabación aérea estabilizada, cobertura de eventos, fotografía de producto y campañas digitales hechas a la medida de tu marca.';
  const waHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    'Hola Carlos, vi tu portafolio y quiero cotizar una producción.',
  );

  return (
    <section
      id="inicio"
      className="relative flex min-h-[86vh] items-end overflow-hidden bg-[#0B121B] pb-16 pt-28 sm:min-h-[90vh] sm:items-center sm:pb-20 sm:pt-28"
    >
      {/* Capa visual inmediata: imagen responsiva prioritaria (0ms para LCP) + showreel real encima */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <picture>
          <source media="(max-width: 767px)" srcSet={assetUrl('/assets/aerial-night-mobile.webp')} />
          <img
            src={assetUrl('/assets/aerial-night-plate.webp')}
            alt=""
            width={1600}
            height={900}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center brightness-[0.82] contrast-[1.06]"
          />
        </picture>

        {allowVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={assetUrl('/assets/aerial-night-mobile.webp')}
            className="absolute inset-0 h-full w-full object-cover object-center brightness-[0.88] contrast-[1.06] motion-reduce:hidden"
          >
            <source src={assetUrl('/assets/samples/reel-drone-finca.mp4')} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Gradiente direccional cálido-azul para garantizar contraste >= 4.5:1 sin ocultar el video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#0B121B] via-[#0B121B]/58 to-[#0B121B]/35 sm:bg-gradient-to-r sm:from-[#0B121B]/92 sm:via-[#0B121B]/65 sm:to-[#0B121B]/25"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#E09F4B]">
            <Play className="h-3.5 w-3.5 fill-current" />
            Carlos Acosta Producciones · Cobertura Nacional
          </p>

          <h1 className="font-display mt-3 text-[2.15rem] font-bold leading-[1.08] tracking-[-0.02em] text-[#F4EFE6] sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E4DFD5] sm:text-lg">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#E09F4B] px-7 py-3 text-sm font-semibold text-[#0B121B] shadow-[0_12px_28px_rgba(224,159,75,0.28)] transition hover:bg-[#EFC27F]"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar por WhatsApp
            </a>

            <Link
              to="/catalogo"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#F4EFE6]/35 bg-[#131C28]/85 px-7 py-3 text-sm font-semibold text-[#F4EFE6] backdrop-blur-sm transition hover:border-[#E09F4B] hover:text-white"
            >
              Ver Portafolio
              <ArrowRight className="h-4 w-4 text-[#E09F4B]" />
            </Link>

            <Link
              to="/agendar"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 px-3 text-sm font-medium text-[#D4CDC2] underline decoration-[#F4EFE6]/30 underline-offset-4 transition hover:text-[#E09F4B]"
            >
              <Calendar className="h-4 w-4 text-[#6FAED4]" />
              Consultar tarifas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});
