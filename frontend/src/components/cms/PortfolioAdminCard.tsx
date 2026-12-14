import { Eye, EyeOff, Film, Image as ImageIcon, Layers, Pencil, Play, Trash2 } from 'lucide-react';
import { CATEGORY_LABELS, type PortfolioItem } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';
import { formatBytesCompact } from '../../utils/format';

interface PortfolioAdminCardProps {
  item: PortfolioItem;
  onTogglePublished: (item: PortfolioItem) => void;
  onEdit: (item: PortfolioItem) => void;
  onDelete: (id: number) => void;
}

export function PortfolioAdminCard({
  item,
  onTogglePublished,
  onEdit,
  onDelete,
}: PortfolioAdminCardProps) {
  const savedRatio =
    item.originalBytes > item.optimizedBytes && item.originalBytes > 0
      ? Math.round((1 - item.optimizedBytes / item.originalBytes) * 100)
      : null;

  return (
    <article className="curatorial-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-4 transition duration-300 hover:border-[#38BDF8]/40">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <img
            src={
              item.mediaType === 'video'
                ? item.posterUrl || assetUrl('/assets/aerial-night-plate.webp')
                : item.fileUrl
            }
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />

          <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5">
            <span className="font-tech inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-[10px] text-[#38BDF8]">
              {item.mediaType === 'video' ? (
                <Film className="h-3 w-3" />
              ) : (
                <ImageIcon className="h-3 w-3" />
              )}
              {formatBytesCompact(item.optimizedBytes)}
            </span>

            {savedRatio !== null && savedRatio > 5 && (
              <span className="font-tech rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 ring-1 ring-emerald-400/40">
                -{savedRatio}%
              </span>
            )}
          </div>

          {item.mediaType === 'video' && (
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/75 text-white"
            >
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
          )}
        </div>

        <h3 className="font-display mt-3 truncate text-base font-bold text-white">{item.title}</h3>
        <p className="font-tech text-[11px] uppercase tracking-wider text-[#38BDF8]/90">
          {CATEGORY_LABELS[item.category]}
        </p>

        {(item.clientName || item.packageBundle) && (
          <div className="mt-2.5 flex items-center gap-1.5 rounded-xl border border-[#FBBF24]/25 bg-[#FBBF24]/10 px-3 py-1.5 text-[11px] text-[#FBBF24]">
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-medium">
              {[item.clientName, item.packageBundle].filter(Boolean).join(' · ')}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onTogglePublished(item)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              item.published
                ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20'
                : 'border-white/15 bg-white/5 text-slate-400 hover:border-[#38BDF8]'
            }`}
          >
            {item.published ? (
              <>
                <Eye className="h-3.5 w-3.5 text-emerald-400" /> Visible
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" /> Oculto
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onEdit(item)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-medium text-[#38BDF8] transition hover:bg-[#38BDF8] hover:text-[#04060A]"
          >
            <Pencil className="h-3.5 w-3.5" /> Editar
          </button>
        </div>

        <button
          type="button"
          onClick={() => onDelete(item.id)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 transition hover:bg-rose-950/50"
        >
          <Trash2 className="h-3.5 w-3.5" /> Eliminar
        </button>
      </div>
    </article>
  );
}
