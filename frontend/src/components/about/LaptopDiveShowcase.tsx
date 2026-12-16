import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { DiveCaseItem } from './aboutCases';
import { assetUrl } from '../../utils/assetUrl';
import { LaptopScreenHud } from './LaptopScreenHud';
import { LaptopTicketCard } from './LaptopTicketCard';

interface LaptopDiveShowcaseProps {
  cases: DiveCaseItem[];
  activeIndex: number;
  flashKey: number;
  isSwappingOut: boolean;
  isExitingToHero: boolean;
  onPrev: () => void;
  onNext: () => void;
  onBackToHero: () => void;
}

export function LaptopDiveShowcase({
  cases,
  activeIndex,
  flashKey,
  isSwappingOut,
  isExitingToHero,
  onPrev,
  onNext,
  onBackToHero,
}: LaptopDiveShowcaseProps) {
  const current = cases[activeIndex] ?? cases[0];
  const indexLabel = `${String(activeIndex + 1).padStart(2, '0')} / ${String(cases.length).padStart(2, '0')}`;

  return (
    <div
      className={`ca-case-plate-land relative flex min-h-[540px] w-full flex-col justify-between gap-6 p-5 transition-all duration-500 sm:p-8 lg:min-h-[600px] ${
        isExitingToHero ? 'scale-105 opacity-0 blur-md' : 'opacity-100'
      }`}
    >
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHero}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#0B121B]/88 px-4 py-2 text-xs font-semibold text-[#F4EFE6] transition hover:border-[#E09F4B]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#E09F4B]" />
          Volver al perfil de Carlos
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-medium tracking-wide text-[#C6D0DF] sm:inline">
            Portafolio en pantalla
          </span>
          <Link
            to="/catalogo"
            className="inline-flex min-h-[44px] items-center rounded-full bg-[#F4EFE6] px-4 py-2 text-xs font-bold text-[#0B121B] transition hover:bg-[#E09F4B]"
          >
            Catálogo completo
          </Link>
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-between gap-6 lg:block">
        <div className="flex w-full justify-center lg:absolute lg:right-0 lg:top-2 lg:z-20 lg:w-auto">
          <LaptopTicketCard caseItem={current} leaving={isSwappingOut || isExitingToHero} />
        </div>

        <div
          className={`w-full max-w-xs text-center transition-all duration-300 lg:absolute lg:bottom-24 lg:left-0 lg:z-20 lg:max-w-[235px] lg:text-left ${
            isSwappingOut || isExitingToHero ? '-translate-y-2 opacity-0' : 'opacity-100'
          }`}
        >
          <p className="text-base font-bold tracking-tight text-[#E09F4B]">{current.keySlug}</p>
          <p className="mt-2 text-sm leading-relaxed text-[#C6D0DF]">{current.description}</p>
          <div className="mt-3 flex items-center justify-center gap-3 lg:justify-start">
            <p className="tabular-nums text-xs font-semibold tracking-wider text-[#9AA9BD]">
              {indexLabel}
            </p>
            {current.actionHref && (
              <Link
                to={current.actionHref}
                className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#6FAED4] underline-offset-4 hover:underline"
              >
                {current.actionLabel || 'Ver en catálogo'} →
              </Link>
            )}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[780px] lg:my-4">
          <div className="ca-dive-mask relative aspect-[3/2] w-full overflow-hidden rounded-xl">
            <img
              src={assetUrl('/assets/carlos-laptop-case-plate.webp')}
              alt="Portátil de edición mostrando producción audiovisual real de Carlos Acosta"
              width={1536}
              height={1024}
              decoding="async"
              className="h-full w-full object-cover"
            />

            <button
              type="button"
              onClick={onNext}
              aria-label="Cambiar al siguiente caso audiovisual"
              className="group absolute cursor-pointer overflow-hidden rounded-[3px] bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E09F4B]"
              style={{
                left: '25.8%',
                top: '18%',
                width: '48.4%',
                height: '50%',
              }}
            >
              <div
                className={`relative h-full w-full transition-all duration-500 ${
                  isSwappingOut ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                {current.mediaType === 'video' ? (
                  <video
                    key={`${current.id}-${current.src}`}
                    src={current.src}
                    poster={current.poster ?? undefined}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="h-full w-full bg-black object-contain"
                  />
                ) : (
                  <img
                    key={`${current.id}-${current.src}`}
                    src={current.src}
                    alt={current.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                )}
                <LaptopScreenHud mode={current.hudMode} actionLabel={current.actionLabel} />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_42%)]"
              />
              <div
                key={flashKey}
                aria-hidden="true"
                className="ca-screen-flash pointer-events-none absolute inset-0 bg-white"
              />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-20 flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onPrev}
          className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-left transition"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/75 text-[#F4EFE6] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#E09F4B] group-hover:text-[#E09F4B] sm:h-12 sm:w-12">
            <ArrowLeft className="h-5 w-5" />
          </span>
          <span className="text-xs font-semibold leading-tight text-[#C6D0DF] sm:text-sm">
            {activeIndex === 0 ? 'Volver a' : 'Fase'}
            <br />
            {activeIndex === 0 ? 'Carlos' : 'anterior'}
          </span>
        </button>

        <span className="hidden text-xs font-medium text-[#9AA9BD] md:inline">
          Usa la rueda del mouse, clic o flechas para recorrer fases
        </span>

        <button
          type="button"
          onClick={onNext}
          className="group inline-flex min-h-[44px] cursor-pointer items-center gap-3 text-right transition"
        >
          <span className="text-xs font-semibold leading-tight text-[#C6D0DF] sm:text-sm">
            Siguiente
            <br />
            fase
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4EFE6] text-[#0B121B] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E09F4B] sm:h-12 sm:w-12">
            <ArrowRight className="h-5 w-5" />
          </span>
        </button>
      </div>
    </div>
  );
}
