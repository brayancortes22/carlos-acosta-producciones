interface PortfolioPackageFieldsProps {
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
  clientName,
  packageBundle,
  projectGroup,
  marketingSummary,
  onChangeClientName,
  onChangePackageBundle,
  onChangeProjectGroup,
  onChangeMarketingSummary,
}: PortfolioPackageFieldsProps) {
  return (
    <div className="space-y-4 rounded-xl border border-[#38BDF8]/20 bg-[#04060A]/45 p-4">
      <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
        Paquete de Cliente &amp; Álbum 3D (opcional — agrupa fotos, videos y publicidad)
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <label className="text-xs">
          <span className="mb-1 block text-slate-300">Cliente / Empresa</span>
          <input
            value={clientName}
            onChange={(e) => onChangeClientName(e.target.value)}
            placeholder="Ej. Hotel Mirador"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3.5 py-2 text-sm text-white"
          />
        </label>

        <label className="text-xs">
          <span className="mb-1 block text-slate-300">Paquete contratado</span>
          <input
            value={packageBundle}
            onChange={(e) => onChangePackageBundle(e.target.value)}
            placeholder="Ej. Foto + Video + Dron + Pauta"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3.5 py-2 text-sm text-white"
          />
        </label>

        <label className="text-xs">
          <span className="mb-1 block text-slate-300">Código de álbum (agrupador)</span>
          <input
            value={projectGroup}
            onChange={(e) => onChangeProjectGroup(e.target.value)}
            placeholder="Ej. hotel-mirador-2026"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3.5 py-2 text-sm text-white"
          />
        </label>
      </div>

      <label className="block text-xs">
        <span className="mb-1 block text-slate-300">Publicidad / Entregable mostrado en ficha</span>
        <input
          value={marketingSummary}
          onChange={(e) => onChangeMarketingSummary(e.target.value)}
          placeholder="Ej. 15 fotos WebP, reel horizontal/vertical y campaña Meta Ads"
          className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3.5 py-2 text-sm text-white"
        />
      </label>
    </div>
  );
}
