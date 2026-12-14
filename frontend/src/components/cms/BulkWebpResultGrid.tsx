import { Download, Trash2 } from 'lucide-react';
import { formatBytesCompact } from '../../utils/format';
import type { CompressedWebpItem } from './useBulkWebp';

interface BulkWebpResultGridProps {
  items: CompressedWebpItem[];
  onDownloadSingle: (item: CompressedWebpItem) => void;
  onRemoveItem: (id: string) => void;
}

export function BulkWebpResultGrid({
  items,
  onDownloadSingle,
  onRemoveItem,
}: BulkWebpResultGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const pct = Math.max(0, Math.round((1 - item.compressedBytes / item.originalBytes) * 100));
        return (
          <article key={item.id} className="curatorial-card flex flex-col justify-between rounded-2xl p-4">
            <div>
              <img
                src={item.previewUrl}
                alt={item.webpName}
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
              <p className="mt-3 truncate text-sm font-semibold text-white">{item.webpName}</p>
              <p className="font-tech mt-1 text-[11px] text-slate-400">
                {item.width}×{item.height} · {formatBytesCompact(item.originalBytes)} ➔{' '}
                <span className="text-emerald-300">
                  {formatBytesCompact(item.compressedBytes)} (-{pct}%)
                </span>
              </p>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => onDownloadSingle(item)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3 py-1.5 text-xs font-medium text-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#04060A]"
              >
                <Download className="h-3.5 w-3.5" /> WebP
              </button>
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                aria-label="Quitar archivo"
                className="cursor-pointer rounded-full border border-rose-500/25 p-1.5 text-rose-300 hover:bg-rose-950/50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
