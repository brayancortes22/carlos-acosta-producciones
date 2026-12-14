import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { createAdminService } from '../../api/client';
import { CATEGORY_LABELS, type ServiceCategory } from '../../types/studio';

interface CreateServiceFormProps {
  onCreated: () => Promise<void>;
  onClose: () => void;
}

const CATEGORIES: ServiceCategory[] = ['drone', 'fotografia', 'video', 'eventos', 'marketing'];

export function CreateServiceForm({ onCreated, onClose }: CreateServiceFormProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('drone');
  const [priceCop, setPriceCop] = useState('450000');
  const [priceLabel, setPriceLabel] = useState('Desde $450.000 COP');
  const [summary, setSummary] = useState('');
  const [showPrice, setShowPrice] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !summary.trim()) {
      setError('Completa el nombre del servicio y su descripción.');
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await createAdminService({
        name: name.trim(),
        category,
        priceCop: Math.max(0, Number(priceCop) || 0),
        priceLabel: priceLabel.trim() || `Desde $${Number(priceCop || 0).toLocaleString('es-CO')} COP`,
        summary: summary.trim(),
        showPrice,
      });
      await onCreated();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos crear el servicio.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 rounded-2xl border border-[#38BDF8]/30 bg-[#0A1428]/90 p-5 shadow-[0_14px_32px_rgba(0,0,0,0.35)]"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            Nuevo servicio o paquete
          </h3>
          <p className="text-xs text-slate-400">
            Se agregará al catálogo público y a la calculadora de presupuesto.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar formulario"
          className="cursor-pointer rounded-full border border-white/15 p-1.5 text-slate-300 hover:border-white/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {error && (
        <p className="mb-3 rounded-lg border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <div>
          <label className="mb-1 block text-xs text-slate-400">Nombre del servicio</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Cobertura Drone + Reel"
            className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-[#38BDF8]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Categoría</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ServiceCategory)}
            className="w-full rounded-xl border border-white/15 bg-[#060D1A] px-3 py-2 text-sm text-white outline-none focus:border-[#38BDF8]"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Tarifa base (COP)</label>
          <input
            type="number"
            min={0}
            value={priceCop}
            onChange={(e) => setPriceCop(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-[#38BDF8]"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-slate-400">Etiqueta comercial</label>
          <input
            type="text"
            value={priceLabel}
            onChange={(e) => setPriceLabel(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-[#38BDF8]"
          />
        </div>
      </div>

      <div className="mt-3">
        <label className="mb-1 block text-xs text-slate-400">Qué incluye este paquete</label>
        <textarea
          rows={2}
          required
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Ej: 2 horas de grabación aérea 4K, 15 fotografías retocadas y entrega en 72 horas."
          className="w-full rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-[#38BDF8]"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <label className="flex cursor-pointer items-center gap-2 text-xs text-slate-300">
          <input
            type="checkbox"
            checked={showPrice}
            onChange={(e) => setShowPrice(e.target.checked)}
            className="accent-[#38BDF8]"
          />
          Mostrar tarifa pública
        </label>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#38BDF8] px-5 py-2 text-xs font-semibold text-[#04060A] transition hover:bg-sky-300 disabled:opacity-60"
        >
          <Plus className="h-3.5 w-3.5" />
          {saving ? 'Creando…' : 'Crear servicio'}
        </button>
      </div>
    </form>
  );
}
