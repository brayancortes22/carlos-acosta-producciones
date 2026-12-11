import { ArrowDownRight, Calendar, Film } from 'lucide-react';
import type { SiteSettings } from '../types/studio';

interface HeroLensSectionProps {
  settings: SiteSettings;
}

export function HeroLensSection({ settings }: HeroLensSectionProps) {
  const kicker =
    settings.hero_kicker || 'C.A PRODUCCIONES · FILM STUDIO & AERIAL 4K';
  const title =
    settings.hero_title || 'Cine aéreo, óptica precisa y marca en movimiento';
  const subtitle =
    settings.hero_subtitle ||
    'Dirección audiovisual con drones FPV y cinema 4K, fotografía profesional, campañas publicitarias, cobertura de eventos y marketing digital.';

  return (
    <section
      id="inicio"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Placa nocturna aérea detrás de la óptica 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/aerial-night-plate.webp')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14)_0%,rgba(4,6,10,0.72)_54%,#04060A_88%)]"
      />

      <div className="relative z-20 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <span className="font-tech mb-6 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#04060A]/75 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#38BDF8] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
          {kicker}
        </span>

        <h1 className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)] sm:text-6xl lg:text-[4.2rem] lg:leading-[1.06]">
          {title}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#agendar"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#38BDF8] px-7 py-3.5 text-sm font-semibold text-[#04060A] shadow-[0_0_32px_rgba(56,189,248,0.35)] transition hover:bg-[#7DD3FC]"
          >
            <Calendar className="h-4 w-4" />
            Agendar Producción
          </a>

          <a
            href="#portafolio"
            className="specular-glass inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium text-white transition hover:border-[#38BDF8]/60"
          >
            <Film className="h-4 w-4 text-[#38BDF8]" />
            Explorar Portafolio
            <ArrowDownRight className="h-4 w-4 opacity-75" />
          </a>
        </div>

        <p className="font-tech mt-12 text-[11px] uppercase tracking-[0.24em] text-slate-400">
          24MM F/1.4 · APERTURA ÓPTICA 3D · DESLIZA PARA VOLAR CON EL DRON
        </p>
      </div>
    </section>
  );
}
