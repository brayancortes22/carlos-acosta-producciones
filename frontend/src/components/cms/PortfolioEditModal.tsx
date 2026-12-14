import { useState } from 'react';
import { Save, X } from 'lucide-react';
import { updatePortfolioItem } from '../../api/client';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceCategory,
} from '../../types/studio';

interface PortfolioEditModalProps {
  item: PortfolioItem;
  existingItems: PortfolioItem[];
  onClose: () => void;
  onSaved: () => Promise<void>;
}

const CATEGORIES: ServiceCategory[] = ['drone', 'fotografia', 'video', 'eventos', 'marketing'];

export function PortfolioEditModal({
  item,
  existingItems,
  onClose,
  onSaved,
}: PortfolioEditModalProps) {
  const [title, setTitle] = useState(item.title);
  const [caption, setCaption] = useState(item.caption);
  const [category, setCategory] = useState<ServiceCategory>(item.category);
  const [clientName, setClientName] = useState(item.clientName ?? '');
  const [packageBundle, setPackageBundle] = useState(item.packageBundle ?? '');
  const [projectGroup, setProjectGroup] = useState(item.projectGroup ?? '');
  const [marketingSummary, setMarketingSummary] = useState(item.marketingSummary ?? '');
  const [featured, setFeatured] = useState(item.featured);
  const [saving, setSaving] = useState(false);

  const presets = Array.from(
    new Map(
      existingItems
        .filter((p) => p.projectGroup && p.clientName)
        .map((p) => [p.projectGroup!, p]),
    ).values(),
  ).slice(0, 4);

  const handleSave = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      await updatePortfolioItem(item.id, {
        title,
        caption,
        category,
        clientName: clientName.trim() || null,
        packageBundle: packageBundle.trim() || null,
        projectGroup: projectGroup.trim() || null,
        marketingSummary: marketingSummary.trim() || null,
        featured,
      });
      await onSaved();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Editar pieza del portafolio"
      className="fixed inset-0 z-[130] flex items-center justify-center overflow-y-auto bg-black/80 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSave}
        onClick={(e) => e.stopPropagation()}
        className="curatorial-card w-full max-w-2xl space-y-4 rounded-3xl border border-[#38BDF8]/35 p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="font-display text-xl font-bold text-white">Editar ficha multimedia</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar editor"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 text-slate-300 hover:border-[#38BDF8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="text-xs">
            <span className="mb-1 block text-slate-300">Título *</span>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2.5 text-sm text-white"
            />
          </label>
          <label className="text-xs">
            <span className="mb-1 block text-slate-300">Categoría</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ServiceCategory)}
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/90 px-3.5 py-2.5 text-sm text-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-xs">
          <span className="mb-1 block text-slate-300">Descripción breve</span>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2.5 text-sm text-white"
          />
        </label>

        {presets.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-tech text-[10px] text-slate-400">Mover al paquete:</span>
            {presets.map((p) => (
              <button
                key={p.projectGroup}
                type="button"
                onClick={() => {
                  setClientName(p.clientName || '');
                  setPackageBundle(p.packageBundle || '');
                  setProjectGroup(p.projectGroup || '');
                  setMarketingSummary(p.marketingSummary || '');
                }}
                className="cursor-pointer rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-0.5 font-tech text-[10px] text-[#FBBF24]"
              >
                {p.clientName}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="Cliente"
            className="rounded-xl border border-white/15 bg-[#04060A]/85 px-3 py-2 text-xs text-white"
          />
          <input
            value={packageBundle}
            onChange={(e) => setPackageBundle(e.target.value)}
            placeholder="Paquete contratado"
            className="rounded-xl border border-white/15 bg-[#04060A]/85 px-3 py-2 text-xs text-white"
          />
          <input
            value={projectGroup}
            onChange={(e) => setProjectGroup(e.target.value)}
            placeholder="Código de hoja"
            className="rounded-xl border border-white/15 bg-[#04060A]/85 px-3 py-2 text-xs text-white"
          />
        </div>

        <input
          value={marketingSummary}
          onChange={(e) => setMarketingSummary(e.target.value)}
          placeholder="Entregables / resultado de pauta"
          className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-3.5 py-2 text-xs text-white"
        />

        <div className="flex items-center justify-between pt-2">
          <label className="inline-flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#38BDF8]"
            />
            Destacado en catálogo
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-2.5 text-xs font-bold text-[#04060A] hover:bg-[#7DD3FC]"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Guardando…' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}
