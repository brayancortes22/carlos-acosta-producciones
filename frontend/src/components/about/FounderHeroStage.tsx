import { ArrowDown, Laptop } from 'lucide-react';
import type { RefObject } from 'react';
import type { SiteSettings } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';
import { FounderLanyardBadge } from './FounderLanyardBadge';

export type DiveVisualPhase = 'hero' | 'diving' | 'case' | 'exiting';

interface FounderHeroStageProps {
  settings: SiteSettings;
  founderName: string;
  locationLabel: string;
  phase: DiveVisualPhase;
  wordmarkRef: RefObject<HTMLDivElement | null>;
  onEnterCase: () => void;
}

export function FounderHeroStage({
  settings,
  founderName,
  locationLabel,
  phase,
  wordmarkRef,
  onEnterCase,
}: FounderHeroStageProps) {
  const isDiving = phase === 'diving';
  const isReturning = phase === 'exiting';

  return (
    <div className={isDiving ? 'ca-dive-zoom-active' : isReturning ? 'ca-dive-zoom-return' : ''}>
      <div className="relative aspect-[5/4] min-h-[340px] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/9]">
        <img
          src={assetUrl('/assets/carlos-studio-plate.webp')}
          alt={`${founderName} en set de estudio cinematográfico`}
          width={1536}
          height={1024}
          decoding="async"
          className="ca-dive-mask absolute inset-0 h-full w-full object-cover object-[50%_10%]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B121B]/82 via-transparent to-[#0B121B]/25"
        />

        {/* Desktop overlay card (oculto en móvil para no tapar el rostro) */}
        <div
          ref={wordmarkRef}
          className={`pointer-events-none hidden transition-all duration-300 md:block md:absolute md:left-8 md:top-7 md:z-[6] md:max-w-xs ${
            isDiving ? '-translate-y-4 opacity-0' : 'opacity-100'
          }`}
        >
          <div className="rounded-2xl border border-white/15 bg-[#0B121B]/88 px-4 py-3 backdrop-blur-md">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E09F4B]">
              Director Audiovisual &amp; Piloto UAS
            </p>
            <p className="font-display mt-0.5 text-lg font-bold text-[#F4EFE6] sm:text-xl">
              {founderName}
            </p>
            <p className="mt-0.5 text-xs text-[#C6D0DF]">{locationLabel}</p>
          </div>
        </div>

        <img
          src={assetUrl('/assets/carlos-studio-cutout.webp')}
          alt={`${founderName} sosteniendo portátil de edición`}
          width={1536}
          height={1024}
          decoding="async"
          className={`pointer-events-none absolute inset-0 z-[4] h-full w-full object-cover object-[50%_10%] transition-opacity duration-500 ${
            isDiving ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <div className="pointer-events-none absolute -top-5 right-3 z-[12] sm:-top-9 sm:right-8 lg:right-12">
          <FounderLanyardBadge settings={settings} exiting={isDiving} />
        </div>

        {/* Pantalla activa e iluminada sobre el portátil */}
        <button
          type="button"
          onClick={onEnterCase}
          title="Abrir portátil y reproducir casos reales"
          aria-label="Hacer zoom al portátil para ver las producciones de Carlos"
          className={`group absolute left-[54.8%] top-[47%] z-[6] hidden h-[33%] w-[24.5%] cursor-pointer overflow-hidden rounded-lg border border-[#E09F4B]/55 bg-[#0B121B] shadow-[0_0_28px_rgba(224,159,75,0.28)] transition hover:scale-[1.02] hover:border-[#E09F4B] md:block ${
            isDiving ? 'pointer-events-none opacity-0' : ''
          }`}
        >
          <img
            src={assetUrl('/assets/carlos-fase-2-edicion-thumb.webp')}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:opacity-100"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#0B121B]/85 via-transparent to-transparent" />
          <span className="absolute bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E09F4B]/50 bg-[#0B121B]/90 px-3 py-1 text-[11px] font-semibold text-[#E09F4B]">
            Ver showreel en pantalla
          </span>
        </button>

        <div
          className={`absolute inset-x-4 bottom-4 z-[7] hidden items-center justify-between gap-3 transition-opacity duration-300 md:flex md:inset-x-8 md:bottom-6 ${
            isDiving ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#0B121B]/85 px-3.5 py-2 backdrop-blur-md">
            <span className="ca-hint-drip" aria-hidden="true" />
            <span className="text-xs font-medium text-[#F4EFE6]">
              Haz clic en el portátil o usa el botón
            </span>
          </div>

          <button
            type="button"
            onClick={onEnterCase}
            className="ml-auto inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-xs font-bold text-[#0B121B] shadow-[0_12px_28px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:bg-[#EFC27F]"
          >
            <Laptop className="h-4 w-4" />
            Ver trabajos en pantalla
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Pie móvil limpio debajo del retrato para no tapar el rostro ni chocar con el gafete */}
      <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0B121B]/90 p-4 md:hidden">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E09F4B]">
            Director Audiovisual &amp; Piloto UAS
          </p>
          <p className="font-display mt-0.5 text-lg font-bold text-[#F4EFE6]">{founderName}</p>
          <p className="mt-0.5 text-xs text-[#C6D0DF]">{locationLabel}</p>
        </div>

        <button
          type="button"
          onClick={onEnterCase}
          className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-xs font-bold text-[#0B121B] transition hover:bg-[#EFC27F]"
        >
          <Laptop className="h-4 w-4" />
          Ver trabajos en pantalla
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
