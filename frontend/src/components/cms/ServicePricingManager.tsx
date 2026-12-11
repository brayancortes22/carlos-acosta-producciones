import { useState } from 'react';
import { Save } from 'lucide-react';
import { updateAdminService } from '../../api/client';
import type { ServiceItem } from '../../types/studio';
import { formatCopPrice } from '../../utils/format';

interface ServicePricingManagerProps {
  services: ServiceItem[];
  onRefresh: () => Promise<void>;
}

export function ServicePricingManager({ services, onRefresh }: ServicePricingManagerProps) {
  const [drafts, setDrafts] = useState<
    Record<
      number,
      {
        priceCop: string;
        showPrice: boolean;
        priceLabel: string;
        summary: string;
        active: boolean;
      }
    >
  >(() =>
    Object.fromEntries(
      services.map((s) => [
        s.id,
        {
          priceCop: s.priceCop != null ? String(s.priceCop) : '',
          showPrice: s.showPrice,
          priceLabel: s.priceLabel,
          summary: s.summary,
          active: s.active,
        },
      ]),
    ),
  );
  const [savingId, setSavingId] = useState<number | null>(null);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const updateField = (
    id: number,
    patch: Partial<{
      priceCop: string;
      showPrice: boolean;
      priceLabel: string;
      summary: string;
      active: boolean;
    }>,
  ) => {
    setDrafts((prev) => {
      const current = prev[id] ?? {
        priceCop: '',
        showPrice: true,
        priceLabel: 'Desde',
        summary: '',
        active: true,
      };
      return { ...prev, [id]: { ...current, ...patch } };
    });
  };

  const handleSave = async (svc: ServiceItem) => {
    const draft = drafts[svc.id];
    if (!draft) return;
    setSavingId(svc.id);
    setSavedBanner(null);

    try {
      const parsedPrice =
        draft.priceCop.trim() === '' ? null : Number(draft.priceCop.replace(/[^\d]/g, ''));

      await updateAdminService(svc.id, {
        priceCop: parsedPrice,
        showPrice: draft.showPrice,
        priceLabel: draft.priceLabel,
        summary: draft.summary,
        active: draft.active,
      });
      await onRefresh();
      setSavedBanner(`Tarifa actualizada para "${svc.name}".`);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-4">
      {savedBanner && (
        <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-3 text-xs text-emerald-200">
          {savedBanner}
        </p>
      )}

      {services.map((svc) => {
        const draft = drafts[svc.id] ?? {
          priceCop: svc.priceCop != null ? String(svc.priceCop) : '',
          showPrice: svc.showPrice,
          priceLabel: svc.priceLabel,
          summary: svc.summary,
          active: svc.active,
        };

        return (
          <div key={svc.id} className="curatorial-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-bold text-white">{svc.name}</h3>
                <p className="font-tech text-xs text-slate-400">
                  Vista pública actual:{' '}
                  {draft.showPrice && draft.priceCop
                    ? `${draft.priceLabel} ${formatCopPrice(Number(draft.priceCop))}`
                    : `Oculto ("Cotizar" · ${draft.priceLabel})`}
                </p>
              </div>

              <label className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={draft.showPrice}
                  onChange={(e) => updateField(svc.id, { showPrice: e.target.checked })}
                  className="h-4 w-4 accent-[#38BDF8]"
                />
                Mostrar precio al público
              </label>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="text-xs">
                <span className="mb-1 block text-slate-400">Costo base (COP)</span>
                <input
                  type="number"
                  min={0}
                  value={draft.priceCop}
                  onChange={(e) => updateField(svc.id, { priceCop: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
                />
              </label>

              <label className="text-xs">
                <span className="mb-1 block text-slate-400">Etiqueta de precio</span>
                <input
                  value={draft.priceLabel}
                  onChange={(e) => updateField(svc.id, { priceLabel: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
                />
              </label>

              <label className="text-xs">
                <span className="mb-1 block text-slate-400">Resumen comercial</span>
                <input
                  value={draft.summary}
                  onChange={(e) => updateField(svc.id, { summary: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
                />
              </label>
            </div>

            <div className="mt-4 flex justify-end">
              <button
                type="button"
                disabled={savingId === svc.id}
                onClick={() => handleSave(svc)}
                className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2 text-xs font-semibold text-[#04060A] hover:bg-[#7DD3FC]"
              >
                <Save className="h-3.5 w-3.5" />
                {savingId === svc.id ? 'Guardando…' : 'Guardar cambios'}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
