import { Layers } from 'lucide-react';
import type { PortfolioItem } from '../../types/studio';

interface PortfolioPackageFieldsProps {
  existingItems: PortfolioItem[];
  clientName: string;
  packageBundle: string;
  projectGroup: string;
  marketingSummary: string;
  onChangeClientName: (value: string) => void;
  onChangePackageBundle: (value: string) => void;
  onChangeProjectGroup: (value: string) => void;
  onChangeMarketingSummary: (value: string) => void;
}

export function PortfolioPackageFields({
  existingItems,
  clientName,
  packageBundle,
  projectGroup,
  marketingSummary,
  onChangeClientName,
  onChangePackageBundle,
  onChangeProjectGroup,
  onChangeMarketingSummary,
}: PortfolioPackageFieldsProps) {
  // Sugerencias de clientes/paquetes existentes para agrupar nuevas fotos/videos en 1 clic
  const presets = Array.from(
    new Map(
      existingItems
        .filter((item) => item.projectGroup && item.clientName)
        .map((item) => [item.projectGroup!, item]),
    ).values(),
  ).slice(0, 4);

  return (
    <div className="space-y-4 rounded-2xl border border-[#38BDF8]/25 bg-[#040812]/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="inline-flex items-center gap-2 font-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
          <Layers className="h-3.5 w-3.5" />
          Agrupar en Paquete de Cliente (Álbum Virtual)
        </p>

        {presets.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-tech text-[10px] text-slate-400">Añadir a:</span>
            {presets.map((preset) => (
              <button
                key={preset.projectGroup}
                type="button"
                onClick={() => {
                  onChangeClientName(preset.clientName || '');
                  onChangePackageBundle(preset.packageBundle || '');
                  onChangeProjectGroup(preset.projectGroup || '');
                  onChangeMarketingSummary(preset.marketingSummary || '');
                }}
                className="cursor-pointer rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-0.5 font-tech text-[10px] text-[#FBBF24] transition hover:bg-[#FBBF24]/25"
              >
                + {preset.clientName}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <label className="text-xs">
          <span className="mb-1 block text-slate-300">Cliente / Marca</span>
          <input
            value={clientName}
            onChange={(e) => onChangeClientName(e.target.value)}
            placeholder="Ej. Hacienda El Mirador"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>

        <label className="text-xs">
          <span className="mb-1 block text-slate-300">Paquete contratado</span>
          <input
            value={packageBundle}
            onChange={(e) => onChangePackageBundle(e.target.value)}
            placeholder="Ej. Foto + Video + Dron FPV"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>

        <label className="text-xs">
          <span className="mb-1 block text-slate-300">Código agrupador (misma hoja)</span>
          <input
            value={projectGroup}
            onChange={(e) => onChangeProjectGroup(e.target.value)}
            placeholder="Ej. hacienda-el-mirador"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
      </div>

      <label className="block text-xs">
        <span className="mb-1 block text-slate-300">Entregables &amp; resultado en la hoja</span>
        <input
          value={marketingSummary}
          onChange={(e) => onChangeMarketingSummary(e.target.value)}
          placeholder="Ej. Reel vertical + 18 fotos WebP + pauta Meta Ads"
          className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2.5 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
        />
      </label>
    </div>
  );
}
