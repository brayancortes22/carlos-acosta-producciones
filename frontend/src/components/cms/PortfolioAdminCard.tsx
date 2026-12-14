import { Eye, EyeOff, Film, Image as ImageIcon, Layers, Trash2 } from 'lucide-react';
import { CATEGORY_LABELS, type PortfolioItem } from '../../types/studio';
import { formatBytesCompact } from '../../utils/format';

interface PortfolioAdminCardProps {
  item: PortfolioItem;
  onTogglePublished: (item: PortfolioItem) => void;
  onDelete: (id: number) => void;
}

export function PortfolioAdminCard({
  item,
  onTogglePublished,
  onDelete,
}: PortfolioAdminCardProps) {
  return (
    <div className="curatorial-card overflow-hidden rounded-2xl p-4">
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

      <h3 className="font-display mt-3 truncate text-sm font-bold text-white">{item.title}</h3>
      <p className="font-tech text-[11px] text-slate-400">{CATEGORY_LABELS[item.category]}</p>

      {(item.clientName || item.packageBundle) && (
        <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-[#FBBF24]/25 bg-[#FBBF24]/10 px-2.5 py-1 text-[11px] text-[#FBBF24]">
          <Layers className="h-3 w-3 shrink-0" />
          <span className="truncate">
            {[item.clientName, item.packageBundle].filter(Boolean).join(' · ')}
          </span>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => onTogglePublished(item)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:border-[#38BDF8]"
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
          onClick={() => onDelete(item.id)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-950/40"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Eliminar
        </button>
      </div>
    </div>
  );
}
