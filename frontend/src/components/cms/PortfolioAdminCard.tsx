import { useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
  Layers,
  MonitorPlay,
  Pencil,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, type PortfolioItem } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';
import { formatBytesCompact } from '../../utils/format';

interface PortfolioAdminCardProps {
  item: PortfolioItem;
  onTogglePublished: (item: PortfolioItem) => void;
  onPreview: (item: PortfolioItem) => void;
  onEdit: (item: PortfolioItem) => void;
  onDelete: (id: number) => void;
}

export function PortfolioAdminCard({
  item,
  onTogglePublished,
  onPreview,
  onEdit,
  onDelete,
}: PortfolioAdminCardProps) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const savedRatio =
    item.originalBytes > item.optimizedBytes && item.originalBytes > 0
      ? Math.round((1 - item.optimizedBytes / item.originalBytes) * 100)
      : null;

  return (
    <article className="curatorial-card group flex flex-col justify-between overflow-hidden rounded-2xl p-4 transition duration-300 hover:border-[#E09F4B]/45">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
          <img
            src={
              item.mediaType === 'video'
                ? item.posterUrl || assetUrl('/assets/aerial-night-mobile.webp')
                : item.fileUrl
            }
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />

          <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-[11px] font-medium text-[#6FAED4]">
              {item.mediaType === 'video' ? (
                <Film className="h-3 w-3" />
              ) : (
                <ImageIcon className="h-3 w-3" />
              )}
              {formatBytesCompact(item.optimizedBytes)}
            </span>

            {savedRatio !== null && savedRatio > 5 && (
              <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-400/40">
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

        <h3 className="font-display mt-3 truncate text-base font-bold text-[#F4EFE6]">
          {item.title}
        </h3>
        <p className="text-xs font-medium text-[#6FAED4]">{CATEGORY_LABELS[item.category]}</p>

        {(item.clientName || item.packageBundle) && (
          <div className="mt-2.5 flex items-center gap-1.5 rounded-xl border border-[#E09F4B]/25 bg-[#E09F4B]/10 px-3 py-1.5 text-xs text-[#E09F4B]">
            <Layers className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-medium">
              {[item.clientName, item.packageBundle].filter(Boolean).join(' · ')}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onTogglePublished(item)}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-medium transition ${
              item.published
                ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200 hover:bg-emerald-500/20'
                : 'border-amber-400/40 bg-amber-500/10 text-amber-200 hover:border-amber-300'
            }`}
          >
            {item.published ? (
              <>
                <Eye className="h-3.5 w-3.5 text-emerald-400" /> Publicado
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5" /> Borrador
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onPreview(item)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F4EFE6] transition hover:border-[#6FAED4]"
          >
            <MonitorPlay className="h-3.5 w-3.5 text-[#6FAED4]" /> Probar
          </button>

          <button
            type="button"
            onClick={() => onEdit(item)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-full border border-[#E09F4B]/40 bg-[#E09F4B]/10 px-3 py-2 text-xs font-medium text-[#E09F4B] transition hover:bg-[#E09F4B] hover:text-[#0B121B]"
          >
            <Pencil className="h-3.5 w-3.5" /> Editar
          </button>
        </div>

        {confirmingDelete ? (
          <div className="flex items-center justify-between gap-2 rounded-xl border border-rose-500/40 bg-rose-950/35 px-3 py-2">
            <span className="text-xs font-medium text-rose-200">¿Mover a papelera?</span>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setConfirmingDelete(false);
                  onDelete(item.id);
                }}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg bg-rose-500 px-2.5 text-xs font-bold text-white"
              >
                <Check className="h-3.5 w-3.5" /> Sí
              </button>
              <button
                type="button"
                onClick={() => setConfirmingDelete(false)}
                className="inline-flex min-h-[36px] cursor-pointer items-center rounded-lg border border-white/20 px-2.5 text-xs text-[#C6D0DF]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-rose-500/30 px-3 py-2 text-xs text-rose-300 transition hover:bg-rose-950/45"
          >
            <Trash2 className="h-3.5 w-3.5" /> Enviar a papelera (14 días)
          </button>
        )}
      </div>
    </article>
  );
}
