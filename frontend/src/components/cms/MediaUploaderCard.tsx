import { Loader2, UploadCloud } from 'lucide-react';
import { deletePortfolioItem, updatePortfolioItem } from '../../api/client';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceCategory,
} from '../../types/studio';
import { PortfolioAdminCard } from './PortfolioAdminCard';
import { PortfolioPackageFields } from './PortfolioPackageFields';
import { usePortfolioUploader } from './usePortfolioUploader';

interface MediaUploaderCardProps {
  items: PortfolioItem[];
  onRefresh: () => Promise<void>;
}

const CATEGORIES: ServiceCategory[] = ['drone', 'fotografia', 'video', 'eventos', 'marketing'];

export function MediaUploaderCard({ items, onRefresh }: MediaUploaderCardProps) {
  const uploader = usePortfolioUploader(onRefresh);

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
      <form onSubmit={uploader.handleUpload} className="curatorial-card space-y-5 rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <UploadCloud className="h-5 w-5 text-[#38BDF8]" />
          <div>
            <h2 className="font-display text-xl font-bold text-white">
              Subir Foto o Video con Compresión Automática
            </h2>
            <p className="text-xs text-slate-400">
              Las fotos pesadas se transforman a WebP (&lt;=1600px) y los videos a H.264 Web
              FastStart eliminando el archivo original pesado automáticamente.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block text-slate-300">Título del proyecto *</span>
            <input
              required
              value={uploader.title}
              onChange={(e) => uploader.setTitle(e.target.value)}
              placeholder="Ej. Vuelo FPV Torre Empresarial Nocturna"
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-2.5 text-white"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1.5 block text-slate-300">Categoría *</span>
            <select
              value={uploader.category}
              onChange={(e) => uploader.setCategory(e.target.value as ServiceCategory)}
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/90 px-4 py-2.5 text-white"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="block text-sm">
          <span className="mb-1.5 block text-slate-300">Descripción breve</span>
          <input
            value={uploader.caption}
            onChange={(e) => uploader.setCaption(e.target.value)}
            placeholder="Equipo utilizado, locación o detalle comercial"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-2.5 text-white"
          />
        </label>

        <PortfolioPackageFields
          clientName={uploader.clientName}
          packageBundle={uploader.packageBundle}
          projectGroup={uploader.projectGroup}
          marketingSummary={uploader.marketingSummary}
          onChangeClientName={uploader.setClientName}
          onChangePackageBundle={uploader.setPackageBundle}
          onChangeProjectGroup={uploader.setProjectGroup}
          onChangeMarketingSummary={uploader.setMarketingSummary}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="block text-sm">
            <span className="sr-only">Seleccionar archivo multimedia</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/quicktime,video/webm"
              onChange={(e) => uploader.setFile(e.target.files?.[0] ?? null)}
              className="block text-xs text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-[#38BDF8]/15 file:px-4 file:py-2 file:font-semibold file:text-[#38BDF8]"
            />
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={uploader.featured}
              onChange={(e) => uploader.setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#38BDF8]"
            />
            Destacar primero en galería
          </label>
        </div>

        {uploader.progress !== null && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#38BDF8]">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {uploader.progress < 100
                  ? `Subiendo archivo… ${uploader.progress}%`
                  : 'Comprimiendo en servidor (Sharp / FFmpeg)…'}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-[#38BDF8] transition-all duration-300"
                style={{ width: `${uploader.progress}%` }}
              />
            </div>
          </div>
        )}

        {uploader.statusMessage && (
          <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-200">
            {uploader.statusMessage}
          </p>
        )}

        {uploader.errorMessage && (
          <p className="rounded-xl border border-rose-500/35 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-200">
            {uploader.errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={uploader.progress !== null}
          className="cursor-pointer rounded-full bg-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#04060A] hover:bg-[#7DD3FC] disabled:opacity-60"
        >
          Optimizar y Publicar
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <PortfolioAdminCard
            key={item.id}
            item={item}
            onTogglePublished={handleTogglePublished}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}
