import { useState } from 'react';
import { Save, Trash2 } from 'lucide-react';
import { deleteAdminService, updateAdminService } from '../../api/client';
import type { ServiceItem } from '../../types/studio';
import { formatCopPrice } from '../../utils/format';

interface ServiceAdminRowProps {
  svc: ServiceItem;
  onRefresh: () => Promise<void>;
  onBanner: (message: string) => void;
}

export function ServiceAdminRow({ svc, onRefresh, onBanner }: ServiceAdminRowProps) {
  const [name, setName] = useState(svc.name);
  const [priceCop, setPriceCop] = useState(svc.priceCop != null ? String(svc.priceCop) : '');
  const [showPrice, setShowPrice] = useState(svc.showPrice);
  const [priceLabel, setPriceLabel] = useState(svc.priceLabel);
  const [summary, setSummary] = useState(svc.summary);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const parsedPrice = priceCop.trim() === '' ? null : Number(priceCop.replace(/[^\d]/g, ''));
      await updateAdminService(svc.id, {
        name: name.trim() || svc.name,
        priceCop: parsedPrice,
        showPrice,
        priceLabel,
        summary,
        active: svc.active,
      });
      await onRefresh();
      onBanner(`Tarifa y detalle actualizados para "${name || svc.name}".`);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`¿Eliminar el servicio "${svc.name}" del catálogo?`)) return;
    setSaving(true);
    try {
      await deleteAdminService(svc.id);
      await onRefresh();
      onBanner(`Servicio "${svc.name}" eliminado.`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="curatorial-card rounded-2xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="font-display w-full max-w-md border-b border-white/15 bg-transparent pb-1 text-lg font-bold text-white outline-none focus:border-[#38BDF8]"
          />
          <p className="font-tech mt-1 text-xs text-slate-400">
            Vista pública actual:{' '}
            {showPrice && priceCop
              ? `${priceLabel} ${formatCopPrice(Number(priceCop))}`
              : `Oculto ("Cotizar" · ${priceLabel})`}
          </p>
        </div>

        <label className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs text-slate-200">
          <input
            type="checkbox"
            checked={showPrice}
            onChange={(e) => setShowPrice(e.target.checked)}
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
            value={priceCop}
            onChange={(e) => setPriceCop(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
          />
        </label>

        <label className="text-xs">
          <span className="mb-1 block text-slate-400">Etiqueta de precio</span>
          <input
            value={priceLabel}
            onChange={(e) => setPriceLabel(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
          />
        </label>

        <label className="text-xs">
          <span className="mb-1 block text-slate-400">Resumen comercial</span>
          <input
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-3 py-2 text-sm text-white"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap justify-between gap-2">
        <button
          type="button"
          disabled={saving}
          onClick={handleDelete}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-500/35 px-4 py-2 text-xs font-medium text-rose-300 hover:bg-rose-950/50"
        >
          <Trash2 className="h-3.5 w-3.5" /> Eliminar
        </button>

        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2 text-xs font-semibold text-[#04060A] hover:bg-[#7DD3FC]"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </div>
    </div>
  );
}
