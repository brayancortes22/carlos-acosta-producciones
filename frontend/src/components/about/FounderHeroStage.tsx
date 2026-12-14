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
  wordmarkRef: RefObject<SVGSVGElement | null>;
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
    <div
      className={`relative aspect-[5/4] min-h-[340px] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[16/9] ${
        isDiving ? 'ca-dive-zoom-active' : isReturning ? 'ca-dive-zoom-return' : ''
      }`}
    >
      {/* Capa 0: Placa de estudio Midnight Sapphire */}
      <img
        src={assetUrl('/assets/carlos-studio-plate.webp')}
        alt="Carlos Acosta en estudio cinematográfico Midnight Sapphire"
        width={1536}
        height={1024}
        decoding="async"
        className="ca-dive-mask absolute inset-0 h-full w-full object-cover object-[50%_18%]"
      />

      {/* Capa 3: Wordmark gigante detrás de Carlos */}
      <svg
        ref={wordmarkRef}
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-[4%] z-[3] h-[28%] w-full px-3 transition-all duration-300 ease-out ${
          isDiving ? '-translate-y-10 opacity-0' : 'ca-wordmark-enter'
        }`}
      >
        <defs>
          <linearGradient id="caWordmarkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
            <stop offset="55%" stopColor="#E0F2FE" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <text
          x="14"
          y="196"
          textLength="1412"
          lengthAdjust="spacingAndGlyphs"
          fill="url(#caWordmarkGrad)"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '210px',
            letterSpacing: '-6px',
          }}
        >
          CARLOS ACOSTA
        </text>
      </svg>

      {/* Capa 4: Recorte transparente pixel-aligned encima de las letras */}
      <img
        src={assetUrl('/assets/carlos-studio-cutout.webp')}
        alt={`${founderName} con dron cinematográfico y portátil de producción`}
        width={1536}
        height={1024}
        decoding="async"
        className={`pointer-events-none absolute inset-0 z-[4] h-full w-full object-cover object-[50%_18%] transition-opacity duration-500 ${
          isDiving ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Capa 5: Gafete/Lanyard interactivo superior derecho (con espacio para jalar y rebotar) */}
      <div className="pointer-events-none absolute -top-5 right-3 z-[12] sm:-top-9 sm:right-8 lg:right-12">
        <FounderLanyardBadge settings={settings} exiting={isDiving} />
      </div>

      {/* Capa 6: Script manuscrito izquierdo + zona clicable sobre la laptop */}
      <p
        className={`ca-dive-script pointer-events-none absolute left-5 top-[23%] z-[6] text-2xl text-[#38BDF8] transition-opacity duration-300 sm:left-10 sm:text-4xl lg:text-5xl ${
          isDiving ? 'opacity-0' : 'ca-script-enter'
        }`}
      >
        film · drone · 4k
      </p>

      <button
        type="button"
        onClick={onEnterCase}
        title="Abrir portátil y reproducir casos reales"
        aria-label="Hacer zoom al portátil para ver las producciones de Carlos"
        className={`group absolute left-[54%] top-[46%] z-[6] hidden h-[36%] w-[26%] cursor-pointer rounded-xl border border-transparent transition hover:border-[#38BDF8]/60 hover:bg-[#38BDF8]/10 md:block ${
          isDiving ? 'pointer-events-none opacity-0' : ''
        }`}
      >
        <span className="specular-glass absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold text-[#38BDF8] opacity-0 transition group-hover:opacity-100">
          Clic para sumergirse ↓
        </span>
      </button>

      {/* Barra inferior de acción + gota animada estilo Haldoren */}
      <div
        className={`absolute inset-x-4 bottom-4 z-[7] flex items-center justify-center transition-opacity duration-300 sm:inset-x-8 sm:bottom-7 sm:justify-between ${
          isDiving ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <div className="specular-glass hidden rounded-2xl px-4 py-2.5 sm:block">
          <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#38BDF8] sm:text-[11px]">
            DIRECTOR &amp; PILOTO UAS · {locationLabel}
          </p>
          <p className="text-sm font-bold text-white sm:text-base">{founderName}</p>
        </div>

        <div className="specular-glass hidden items-center gap-3 rounded-full px-3.5 py-1.5 md:flex">
          <span className="ca-hint-drip" aria-hidden="true" />
          <span className="font-tech text-[11px] uppercase tracking-[0.18em] text-white">
            Haz clic en el portátil
          </span>
        </div>

        <button
          type="button"
          onClick={onEnterCase}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#070D1A] shadow-[0_12px_28px_rgba(56,189,248,0.32)] transition hover:-translate-y-0.5 hover:bg-[#7DD3FC]"
        >
          <Laptop className="h-4 w-4" />
          Ver qué hago en laptop
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
