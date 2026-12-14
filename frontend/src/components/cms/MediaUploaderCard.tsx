import { useState } from 'react';
import { Camera, Film, Globe, Loader2, Navigation, Sparkles } from 'lucide-react';
import { deletePortfolioItem, updatePortfolioItem } from '../../api/client';
import { CATEGORY_LABELS, type PortfolioItem, type ServiceCategory } from '../../types/studio';
import { MediaDropzonePreview } from './MediaDropzonePreview';
import { PortfolioAdminCard } from './PortfolioAdminCard';
import { PortfolioEditModal } from './PortfolioEditModal';
import { PortfolioPackageFields } from './PortfolioPackageFields';
import { PortfolioStatsStrip } from './PortfolioStatsStrip';
import { usePortfolioUploader } from './usePortfolioUploader';

interface MediaUploaderCardProps {
  items: PortfolioItem[];
  onRefresh: () => Promise<void>;
}

const CATEGORY_PILLS: Array<{ key: ServiceCategory; label: string; Icon: typeof Camera }> = [
  { key: 'drone', label: 'Drones 4K', Icon: Navigation },
  { key: 'fotografia', label: 'Fotografía Pro', Icon: Camera },
  { key: 'video', label: 'Video & Cine', Icon: Film },
  { key: 'eventos', label: 'Eventos', Icon: Sparkles },
  { key: 'marketing', label: 'Marketing', Icon: Globe },
];

export function MediaUploaderCard({ items, onRefresh }: MediaUploaderCardProps) {
  const uploader = usePortfolioUploader(onRefresh);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  const handleTogglePublished = async (item: PortfolioItem) => {
    await updatePortfolioItem(item.id, { published: !item.published });
    await onRefresh();
  };

  const handleDelete = async (id: number) => {
    await deletePortfolioItem(id);
    await onRefresh();
  };

  return (
    <div className="space-y-8">
      <PortfolioStatsStrip items={items} />

      <form
        onSubmit={uploader.handleUpload}
        className="curatorial-card space-y-6 rounded-3xl border border-[#38BDF8]/25 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
              ESTUDIO CREADOR · OPTIMIZACIÓN EN UN PASO
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
              Sube y comprime fotos o reels de tu empresa
            </h2>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-slate-200">
            <input
              type="checkbox"
              checked={uploader.featured}
              onChange={(e) => uploader.setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#38BDF8]"
            />
            Mostrar primero en Álbum
          </label>
        </div>

        <MediaDropzonePreview file={uploader.file} onSelectFile={uploader.setFile} />

        <div>
          <span className="mb-2 block text-xs font-medium text-slate-300">
            Categoría del trabajo *
          </span>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_PILLS.map(({ key, label, Icon }) => {
              const active = uploader.category === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => uploader.setCategory(key)}
                  aria-label={CATEGORY_LABELS[key]}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    active
                      ? 'border-[#38BDF8] bg-[#38BDF8] text-[#04060A] shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                      : 'border-white/15 bg-[#04060A]/75 text-slate-300 hover:border-[#38BDF8]/50 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block text-slate-300">Título de la producción *</span>
            <input
              required
              value={uploader.title}
              onChange={(e) => uploader.setTitle(e.target.value)}
              placeholder="Ej. Sobrevuelo FPV Atardecer Cafetal"
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-4 py-2.5 text-white focus:border-[#38BDF8] focus:outline-none"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1.5 block text-slate-300">Nota técnica o comercial</span>
            <input
              value={uploader.caption}
              onChange={(e) => uploader.setCaption(e.target.value)}
              placeholder="Cámara utilizada, lente o resultado"
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 px-4 py-2.5 text-white focus:border-[#38BDF8] focus:outline-none"
            />
          </label>
        </div>

        <PortfolioPackageFields
          existingItems={items}
          clientName={uploader.clientName}
          packageBundle={uploader.packageBundle}
          projectGroup={uploader.projectGroup}
          marketingSummary={uploader.marketingSummary}
          onChangeClientName={uploader.setClientName}
          onChangePackageBundle={uploader.setPackageBundle}
          onChangeProjectGroup={uploader.setProjectGroup}
          onChangeMarketingSummary={uploader.setMarketingSummary}
        />

        {uploader.progress !== null && (
          <div className="space-y-2 rounded-2xl border border-[#38BDF8]/30 bg-[#04060A]/80 p-4">
            <div className="flex items-center justify-between text-xs font-medium text-[#38BDF8]">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                {uploader.progress < 100
                  ? `Subiendo archivo… ${uploader.progress}%`
                  : 'Comprimiendo en servidor (Sharp / FFmpeg H.264)…'}
              </span>
              <span>{uploader.progress}%</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-emerald-400 transition-all duration-300"
                style={{ width: `${uploader.progress}%` }}
              />
            </div>
          </div>
        )}

        {uploader.statusMessage && (
          <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/35 px-4 py-3 text-xs font-medium text-emerald-200">
            {uploader.statusMessage}
          </p>
        )}

        {uploader.errorMessage && (
          <p className="rounded-xl border border-rose-500/35 bg-rose-950/35 px-4 py-3 text-xs font-medium text-rose-200">
            {uploader.errorMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-tech text-[11px] text-slate-400">
            Al guardar, aparece de inmediato en el Álbum Virtual y en Tarjetas.
          </p>
          <button
            type="submit"
            disabled={uploader.progress !== null}
            className="cursor-pointer rounded-full bg-[#38BDF8] px-7 py-3 text-sm font-bold text-[#04060A] shadow-[0_8px_24px_rgba(56,189,248,0.3)] transition hover:-translate-y-0.5 hover:bg-[#7DD3FC] disabled:opacity-60"
          >
            Optimizar y Publicar
          </button>
        </div>
      </form>

      <div>
        <h3 className="font-display mb-4 text-lg font-bold text-white">
          Biblioteca multimedia ({items.length})
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <PortfolioAdminCard
              key={item.id}
              item={item}
              onTogglePublished={handleTogglePublished}
              onEdit={setEditingItem}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      {editingItem && (
        <PortfolioEditModal
          item={editingItem}
          existingItems={items}
          onClose={() => setEditingItem(null)}
          onSaved={onRefresh}
        />
      )}
    </div>
  );
}
