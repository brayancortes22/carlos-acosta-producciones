import { useState } from 'react';
import { Eye, EyeOff, Film, Image as ImageIcon, Loader2, Trash2, UploadCloud } from 'lucide-react';
import {
  deletePortfolioItem,
  updatePortfolioItem,
  uploadPortfolioMedia,
} from '../../api/client';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceCategory,
} from '../../types/studio';
import { formatBytesCompact } from '../../utils/format';

interface MediaUploaderCardProps {
  items: PortfolioItem[];
  onRefresh: () => Promise<void>;
}

const CATEGORIES: ServiceCategory[] = ['drone', 'fotografia', 'video', 'eventos', 'marketing'];

export function MediaUploaderCard({ items, onRefresh }: MediaUploaderCardProps) {
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('drone');
  const [featured, setFeatured] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!file) {
      setErrorMessage('Selecciona primero una foto o un video para optimizar y subir.');
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);
    setProgress(0);

    try {
      const fd = new FormData();
      fd.append('title', title);
      fd.append('caption', caption);
      fd.append('category', category);
      fd.append('featured', String(featured));
      fd.append('published', 'true');
      fd.append('media', file);

      const { item } = await uploadPortfolioMedia(fd, (pct) => setProgress(pct));
      setStatusMessage(
        `Subido y convertido (${formatBytesCompact(item.originalBytes)} → ${formatBytesCompact(item.optimizedBytes)}).`,
      );
      setTitle('');
      setCaption('');
      setFile(null);
      await onRefresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Fallo al subir el archivo.');
    } finally {
      setProgress(null);
    }
  };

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
      <form onSubmit={handleUpload} className="curatorial-card space-y-5 rounded-2xl p-6">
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
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej. Vuelo FPV Torre Empresarial Nocturna"
              className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-2.5 text-white"
            />
          </label>

          <label className="text-sm">
            <span className="mb-1.5 block text-slate-300">Categoría *</span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ServiceCategory)}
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
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Equipo utilizado, locación o detalle comercial"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/80 px-4 py-2.5 text-white"
          />
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="block text-sm">
            <span className="sr-only">Seleccionar archivo multimedia</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/quicktime,video/webm"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block text-xs text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-[#38BDF8]/15 file:px-4 file:py-2 file:font-semibold file:text-[#38BDF8]"
            />
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#38BDF8]"
            />
            Destacar primero en galería
          </label>
        </div>

        {progress !== null && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-[#38BDF8]">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {progress < 100
                  ? `Subiendo archivo… ${progress}%`
                  : 'Comprimiendo en servidor (Sharp / FFmpeg)…'}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-[#38BDF8] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {statusMessage && (
          <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-2.5 text-xs text-emerald-200">
            {statusMessage}
          </p>
        )}

        {errorMessage && (
          <p className="rounded-xl border border-rose-500/35 bg-rose-950/30 px-4 py-2.5 text-xs text-rose-200">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={progress !== null}
          className="rounded-full bg-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#04060A] hover:bg-[#7DD3FC] disabled:opacity-60"
        >
          Optimizar y Publicar
        </button>
      </form>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="curatorial-card overflow-hidden rounded-2xl p-4">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
              <img
                src={
                  item.mediaType === 'video'
                    ? item.posterUrl || '/assets/aerial-night-plate.webp'
                    : item.fileUrl
                }
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <span className="font-tech absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[10px] text-[#38BDF8]">
                {item.mediaType === 'video' ? (
                  <Film className="h-3 w-3" />
                ) : (
                  <ImageIcon className="h-3 w-3" />
                )}
                {formatBytesCompact(item.optimizedBytes)}
              </span>
            </div>

            <h3 className="font-display mt-3 truncate text-sm font-bold text-white">
              {item.title}
            </h3>
            <p className="font-tech text-[11px] text-slate-400">
              {CATEGORY_LABELS[item.category]}
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => handleTogglePublished(item)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:border-[#38BDF8]"
              >
                {item.published ? (
                  <>
                    <Eye className="h-3.5 w-3.5 text-emerald-400" /> Visible
                  </>
                ) : (
                  <>
                    <EyeOff className="h-3.5 w-3.5 text-slate-400" /> Oculto
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-950/40"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
