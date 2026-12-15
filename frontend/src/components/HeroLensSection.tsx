import { memo } from 'react';
import { ArrowRight, Calendar, Images } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHeroParallaxVars } from '../hooks/useHeroParallaxVars';
import type { SiteSettings } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';

interface HeroLensSectionProps {
  settings: SiteSettings;
}

export const HeroLensSection = memo(function HeroLensSection({ settings }: HeroLensSectionProps) {
  const heroRef = useHeroParallaxVars<HTMLElement>();
  const title =
    settings.hero_title || 'Cine aéreo, óptica precisa y marca en movimiento';
  const subtitle =
    settings.hero_subtitle ||
    'Dirección audiovisual con drones FPV y cinema 4K, fotografía profesional, campañas publicitarias, eventos y marketing digital.';

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative flex min-h-[94vh] items-center justify-center overflow-hidden bg-[#04070F] pt-28 pb-20 sm:pt-24 sm:pb-16"
    >
      {/* Capa 0: Video aéreo cinematográfico en profundidad lenta + respaldo para reduced-motion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-4%] z-0 transition-transform duration-100 will-change-transform"
        style={{
          transform:
            'translate3d(calc(var(--hero-px, 0) * -14px), calc(var(--hero-py, 0) * -10px + var(--hero-sy, 0) * 48px), 0) scale(1.06)',
        }}
      >
        <div
          className="hidden h-full w-full bg-cover bg-center motion-reduce:block"
          style={{ backgroundImage: `url('${assetUrl('/assets/aerial-night-plate.webp')}')` }}
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={assetUrl('/assets/aerial-night-plate.webp')}
          className="h-full w-full object-cover object-[50%_76%] opacity-85 brightness-[1.1] contrast-[1.12] motion-reduce:hidden"
        >
          <source src={assetUrl('/assets/footer-aerial-loop.mp4')} type="video/mp4" />
        </video>
      </div>

      {/* Viñeta editorial y fusión inferior limpia con la siguiente sección */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_78%_70%_at_50%_46%,rgba(4,7,15,0.44)_0%,rgba(6,11,22,0.64)_64%,#0A1222_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-b from-transparent to-[#0A1222]"
      />

      {/* Plano medio-trasero: cámara cinema con desenfoque sutil de profundidad */}
      <img
        src={assetUrl('/assets/props/camera-rig.webp')}
        alt=""
        aria-hidden="true"
        width={720}
        height={540}
        decoding="async"
        style={{
          transform:
            'translate3d(calc(var(--hero-px, 0) * -18px), calc(var(--hero-py, 0) * -14px + var(--hero-sy, 0) * 24px), 0) rotate(-6deg)',
        }}
        className="pointer-events-none absolute left-4 top-24 z-[14] hidden w-36 object-contain opacity-80 blur-[0.4px] drop-shadow-[0_26px_38px_rgba(2,5,14,0.9)] transition-transform duration-100 will-change-transform md:block lg:left-10 lg:top-28 lg:w-44"
      />

      {/* Plano frontal izquierdo: claqueta metálica unificada */}
      <img
        src={assetUrl('/assets/props/clapperboard.webp')}
        alt=""
        aria-hidden="true"
        width={640}
        height={640}
        decoding="async"
        style={{
          transform:
            'translate3d(calc(var(--hero-px, 0) * 22px), calc(var(--hero-py, 0) * 18px - var(--hero-sy, 0) * 18px), 0) rotate(6deg)',
        }}
        className="pointer-events-none absolute bottom-12 left-6 z-[16] hidden w-32 object-contain opacity-90 drop-shadow-[0_30px_42px_rgba(2,5,14,0.95)] transition-transform duration-100 will-change-transform md:block lg:bottom-16 lg:left-12 lg:w-36"
      />

      {/* Plano frontal derecho: teleobjetivo cinema prime */}
      <img
        src={assetUrl('/assets/props/cinema-lens.webp')}
        alt=""
        aria-hidden="true"
        width={640}
        height={640}
        decoding="async"
        style={{
          transform:
            'translate3d(calc(var(--hero-px, 0) * 28px), calc(var(--hero-py, 0) * 22px - var(--hero-sy, 0) * 22px), 0) rotate(-8deg)',
        }}
        className="pointer-events-none absolute bottom-6 right-4 z-[16] w-20 object-contain opacity-90 drop-shadow-[0_30px_42px_rgba(2,5,14,0.95)] transition-transform duration-100 will-change-transform sm:bottom-14 sm:right-10 sm:w-32 lg:w-40"
      />

      {/* Contenido editorial principal: jerarquía pura sin ruido decorativo */}
      <div
        className="relative z-20 mx-auto flex max-w-3xl flex-col items-center px-6 text-center transition-transform duration-100 will-change-transform"
        style={{
          transform:
            'translate3d(calc(var(--hero-px, 0) * 8px), calc(var(--hero-py, 0) * 6px), 0)',
        }}
      >
        <h1 className="font-display text-[2.25rem] font-bold leading-[1.06] tracking-[-0.025em] text-white [text-shadow:0_8px_36px_rgba(2,5,14,0.9)] sm:text-5xl lg:text-[4.15rem]">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-200/95 [text-shadow:0_2px_20px_rgba(2,5,14,0.95)] sm:text-lg">
          {subtitle}
        </p>

        <div className="mt-9 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
          <Link
            to="/catalogo"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#38BDF8] px-7 py-3.5 text-sm font-semibold text-[#04060A] shadow-[0_14px_34px_rgba(56,189,248,0.34)] transition hover:bg-[#7DD3FC]"
          >
            <Images className="h-4 w-4" />
            Ver Catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            to="/agendar"
            className="specular-glass inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium text-white transition hover:border-[#38BDF8]/70"
          >
            <Calendar className="h-4 w-4 text-[#38BDF8]" />
            Costos y Agenda
          </Link>
        </div>

        <a
          href="#servicios-dron"
          className="mt-12 inline-flex flex-col items-center gap-2 text-xs font-medium tracking-wide text-slate-300/80 transition hover:text-white"
        >
          <span>Explorar áreas de producción</span>
          <span className="h-6 w-px bg-gradient-to-b from-[#38BDF8] to-transparent" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
});
