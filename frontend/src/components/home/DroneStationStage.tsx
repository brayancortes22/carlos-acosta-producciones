import { memo } from 'react';
import type { ServiceCategory } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';

interface DroneStationStageProps {
  category: ServiceCategory;
  index: number;
  active: boolean;
}

const STAGE_THEMES: Record<
  ServiceCategory,
  {
    telemetry: string;
    spec: string;
    backdropImg?: string;
    propImg?: string;
    secondaryProp?: string;
    bars?: string[];
  }
> = {
  drone: {
    telemetry: 'FPV FLIGHT · ALT 120M · HORIZONTE 4K',
    spec: 'Estabilización 3-ejes + Ruta GPS',
    backdropImg: assetUrl('/assets/aerial-night-plate.webp'),
  },
  fotografia: {
    telemetry: 'OPTICS 135MM T1.5 · ISO 200 · RAW 16-BIT',
    spec: 'Iluminación de estudio + Color WebP',
    propImg: assetUrl('/assets/props/cinema-lens.webp'),
    secondaryProp: assetUrl('/assets/props/studio-led.webp'),
  },
  video: {
    telemetry: 'CINEMA RIG · 24FPS · REC H.264',
    spec: 'Dirección comercial & Claqueta de rodaje',
    propImg: assetUrl('/assets/props/camera-rig.webp'),
    secondaryProp: assetUrl('/assets/props/clapperboard.webp'),
  },
  eventos: {
    telemetry: 'LIVE COVERAGE · MULTI-CAM · LED BI-COLOR',
    spec: 'Registro multicámara tierra + aire',
    backdropImg: assetUrl('/assets/aerial-night-plate.webp'),
    propImg: assetUrl('/assets/props/studio-led.webp'),
  },
  marketing: {
    telemetry: 'DIGITAL GROWTH · REELS 9:16 · PAUTA',
    spec: 'Calendario visual & Piezas de conversión',
    propImg: assetUrl('/assets/props/clapperboard.webp'),
    bars: ['ALCANCE', 'RETENCIÓN', 'CONVERSIÓN'],
  },
};

export const DroneStationStage = memo(function DroneStationStage({
  category,
  active,
}: DroneStationStageProps) {
  const theme = STAGE_THEMES[category] ?? STAGE_THEMES.drone;

  // Z-index estricto z-[5] para quedar DETRÁS del <canvas> 3D (z-10) mientras el dron vuela por delante
  return (
    <div
      aria-hidden="true"
      className={`relative z-[5] hidden aspect-[16/10] w-full overflow-hidden rounded-3xl border transition-colors duration-300 lg:block ${
        active
          ? 'border-[#38BDF8]/65 bg-[#0D1A33]/85'
          : 'border-white/10 bg-[#0B152A]/65'
      }`}
    >
      {theme.backdropImg && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50 transition-opacity duration-500"
          style={{ backgroundImage: `url('${theme.backdropImg}')` }}
        />
      )}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.16)_0%,rgba(10,18,34,0.68)_75%)]" />

      {/* Retícula visor cinematográfico y horizonte artificial */}
      <div className="pointer-events-none absolute inset-5 rounded-2xl border border-white/10">
        <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-[#38BDF8]/55" />
        <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-[#38BDF8]/55" />
        <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#38BDF8]/55" />
        <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#38BDF8]/55" />
      </div>

      {/* Utilería contextual de estudio en esquinas sin obstruir el centro del vuelo 3D */}
      {theme.propImg && (
        <img
          src={theme.propImg}
          alt=""
          width={240}
          height={180}
          decoding="async"
          className="absolute bottom-6 left-7 w-36 -rotate-6 object-contain opacity-80 drop-shadow-[0_20px_28px_rgba(2,5,14,0.85)]"
        />
      )}
      {theme.secondaryProp && (
        <img
          src={theme.secondaryProp}
          alt=""
          width={200}
          height={160}
          decoding="async"
          className="absolute right-7 top-10 w-28 rotate-6 object-contain opacity-75 drop-shadow-[0_18px_26px_rgba(2,5,14,0.85)]"
        />
      )}

      {theme.bars && (
        <div className="absolute bottom-14 right-8 flex items-end gap-2.5 opacity-75">
          {theme.bars.map((label, barIdx) => (
            <div key={label} className="flex flex-col items-center gap-1.5">
              <span
                className="w-6 rounded-t-md bg-gradient-to-t from-[#38BDF8]/40 to-[#38BDF8]"
                style={{ height: `${38 + barIdx * 24}px` }}
              />
              <span className="font-tech text-[9px] text-sky-200">{label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Meta técnica sutil sin etiquetas repetitivas */}
      <div className="absolute inset-x-8 top-6 flex items-center justify-between">
        <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#7DD3FC]/85">
          {theme.telemetry}
        </span>
      </div>

      <div className="absolute inset-x-8 bottom-6 flex items-center justify-between">
        <span className="font-tech text-[11px] text-slate-300/90">{theme.spec}</span>
      </div>
    </div>
  );
});
