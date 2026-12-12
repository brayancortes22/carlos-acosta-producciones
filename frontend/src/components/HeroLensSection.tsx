import { memo } from 'react';
import { ArrowRight, Calendar, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../types/studio';

interface HeroLensSectionProps {
  settings: SiteSettings;
}

export const HeroLensSection = memo(function HeroLensSection({ settings }: HeroLensSectionProps) {
  const title =
    settings.hero_title || 'Cine aéreo, óptica precisa y marca en movimiento';
  const subtitle =
    settings.hero_subtitle ||
    'Dirección audiovisual con drones FPV y cinema 4K, fotografía profesional, campañas publicitarias, cobertura de eventos y marketing digital.';

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pt-40 pb-16 sm:pt-24 sm:pb-14"
    >
      {/* Fondo aéreo nocturno bien visible en azul medianoche con centro oscurecido suavemente para lectura nítida */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-center opacity-75"
        style={{ backgroundImage: "url('/assets/aerial-night-plate.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(6,13,28,0.82)_0%,rgba(10,18,34,0.62)_58%,#0A1222_95%)]"
      />

      {/* Guías sutiles de visor de cámara profesional */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-6 top-20 z-10 hidden sm:block"
      >
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-4">
          <div className="flex items-center justify-between text-[10px] font-tech tracking-[0.22em] text-sky-200/75">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#0A1222]/85 px-2.5 py-1">
              <span className="h-2 w-2 animate-pulse rounded-full bg-rose-500" />
              REC · 4K 60FPS · RAW
            </span>
            <span className="rounded-md border border-white/15 bg-[#0A1222]/85 px-2.5 py-1">
              24MM · F/1.4 · ISO 400
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] font-tech tracking-[0.22em] text-sky-200/60">
            <span>STABILIZED GIMBAL · AF-C</span>
            <span>AF AREA · WIDE</span>
          </div>
        </div>
      </div>

      {/* Objetos reales de fotografía y cine flotando en posiciones despejadas */}
      <img
        src="/assets/props/camera-rig.webp"
        alt=""
        aria-hidden="true"
        width={300}
        height={240}
        decoding="async"
        className="pointer-events-none absolute left-3 top-[74px] z-15 w-16 rotate-[-10deg] object-contain opacity-90 sm:left-8 sm:top-28 sm:w-44 lg:w-52"
      />
      <img
        src="/assets/props/studio-led.webp"
        alt=""
        aria-hidden="true"
        width={260}
        height={240}
        decoding="async"
        className="pointer-events-none absolute right-3 top-[74px] z-15 w-16 rotate-[12deg] object-contain opacity-90 sm:right-8 sm:top-[44%] sm:w-40 lg:w-44"
      />
      <img
        src="/assets/props/clapperboard.webp"
        alt=""
        aria-hidden="true"
        width={260}
        height={220}
        decoding="async"
        className="pointer-events-none absolute bottom-5 left-3 z-15 w-16 rotate-[8deg] object-contain opacity-90 sm:bottom-12 sm:left-10 sm:w-40 lg:w-46"
      />
      <img
        src="/assets/props/cinema-lens.webp"
        alt=""
        aria-hidden="true"
        width={280}
        height={240}
        decoding="async"
        className="pointer-events-none absolute bottom-5 right-3 z-15 w-16 rotate-[-10deg] object-contain opacity-90 sm:bottom-12 sm:right-12 sm:w-40 lg:w-48"
      />

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-5 text-center">
        <span className="font-tech mb-5 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#38BDF8]/45 bg-[#0D1A33]/95 px-4 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC] shadow-lg sm:text-xs">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
          C.A PRODUCCIONES · CINE &amp; DRONES 4K
        </span>

        <h1 className="font-display px-2 text-[2.1rem] font-bold leading-[1.08] tracking-tight text-white [text-shadow:0_4px_24px_rgba(4,10,24,0.9)] sm:text-5xl lg:text-[4rem]">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl px-2 text-sm leading-relaxed text-slate-100 [text-shadow:0_2px_16px_rgba(4,10,24,0.9)] sm:text-lg">
          {subtitle}
        </p>

        <div className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
          <Link
            to="/catalogo"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#38BDF8] px-7 py-3.5 text-sm font-semibold text-[#04060A] shadow-[0_0_32px_rgba(56,189,248,0.42)] transition hover:bg-[#7DD3FC]"
          >
            <Images className="h-4 w-4" />
            Ver Catálogo de Fotos
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            to="/agendar"
            className="specular-glass inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium text-white transition hover:border-[#38BDF8]"
          >
            <Calendar className="h-4 w-4 text-[#38BDF8]" />
            Costos y Agendar Cita
          </Link>
        </div>

        <a
          href="#servicios-dron"
          className="font-tech mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0C172D]/90 px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-sky-200 transition hover:border-[#38BDF8] hover:text-white sm:mt-10 sm:text-[11px]"
        >
          EL DRON GUÍA TU RECORRIDO ↓ DESLIZA PARA EXPLORAR
        </a>
      </div>
    </section>
  );
});
