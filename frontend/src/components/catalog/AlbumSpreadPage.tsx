import { useEffect, useState } from 'react';
import { Film, Image as ImageIcon, Layers, Play } from 'lucide-react';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceItem,
} from '../../types/studio';
import { formatBytesCompact } from '../../utils/format';
import type { AlbumProjectChapter } from './albumChapters';
import { AlbumHangTag } from './AlbumHangTag';

interface AlbumSpreadPageProps {
  chapter: AlbumProjectChapter;
  side: 'left' | 'right';
  matchingService?: ServiceItem;
  secondaryItems: PortfolioItem[];
  onInspect: (item: PortfolioItem) => void;
}

export function AlbumSpreadPage({
  chapter,
  side,
  matchingService,
  secondaryItems,
  onInspect,
}: AlbumSpreadPageProps) {
  const [selectedPieceIdx, setSelectedPieceIdx] = useState(0);

  useEffect(() => {
    setSelectedPieceIdx(0);
  }, [chapter.key]);

  const activeItem = chapter.items[selectedPieceIdx] ?? chapter.leadItem;
  const categoryUpper = (CATEGORY_LABELS[activeItem.category] || activeItem.category).toUpperCase();
  const formattedNumber = String(chapter.chapterNumber).padStart(2, '0');
  const year = activeItem.createdAt ? activeItem.createdAt.slice(0, 4) : '2026';
  const hasBundleMeta = Boolean(
    chapter.clientName || chapter.packageBundle || chapter.marketingSummary,
  );
  const stackThumb = chapter.items[1] ?? secondaryItems[0];

  const handleCycleBundlePiece = () => {
    if (chapter.items.length > 1) {
      setSelectedPieceIdx((prev) => (prev + 1) % chapter.items.length);
      return;
    }
    onInspect(activeItem);
  };

  return (
    <article
      className={`ca-album-sheet ${
        side === 'left' ? 'ca-album-sheet-left' : 'ca-album-sheet-right'
      }`}
    >
      <div>
        <header className="border-b border-[#b9ab90] pb-2 text-center">
          <p className="font-tech text-[10px] font-semibold tracking-[0.22em] text-[#6d5d43]">
            HOJA {formattedNumber} // {categoryUpper}
          </p>
          <h3 className="font-editorial mt-0.5 text-base font-semibold uppercase tracking-wide text-[#1a1815] sm:text-xl">
            {chapter.clientName || activeItem.title}
          </h3>
        </header>

        <div className="ca-photo-frame group mt-3 aspect-[16/10] w-full sm:mt-4">
          <span aria-hidden="true" className="ca-photo-corner tl" />
          <span aria-hidden="true" className="ca-photo-corner tr" />
          <span aria-hidden="true" className="ca-photo-corner bl" />
          <span aria-hidden="true" className="ca-photo-corner br" />

          <button
            type="button"
            onClick={() => onInspect(activeItem)}
            aria-label={`Ver ${activeItem.title} en pantalla completa`}
            className="relative h-full w-full cursor-pointer overflow-hidden text-left"
          >
            {activeItem.mediaType === 'video' ? (
              <video
                key={activeItem.fileUrl}
                src={activeItem.fileUrl}
                poster={activeItem.posterUrl ?? undefined}
                muted
                loop
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={activeItem.fileUrl}
                alt={activeItem.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            )}

            <span className="font-tech absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded bg-[#070d1a]/85 px-2 py-0.5 text-[10px] text-[#7dd3fc]">
              {activeItem.mediaType === 'video' ? (
                <>
                  <Film className="h-3 w-3" /> MP4 H.264
                </>
              ) : (
                <>
                  <ImageIcon className="h-3 w-3" /> WEBP ·{' '}
                  {activeItem.optimizedBytes ? formatBytesCompact(activeItem.optimizedBytes) : '92 KB'}
                </>
              )}
            </span>

            {activeItem.mediaType === 'video' && (
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#070d1a]/75 text-white shadow-lg transition group-hover:scale-110 group-hover:bg-[#38bdf8] group-hover:text-[#070d1a]">
                <Play className="ml-0.5 h-5 w-5" />
              </span>
            )}
          </button>
        </div>

        {chapter.items.length > 1 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {chapter.items.map((piece, idx) => (
              <button
                key={piece.id}
                type="button"
                onClick={() => setSelectedPieceIdx(idx)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2 py-1 font-tech text-[10px] uppercase tracking-wider transition ${
                  idx === selectedPieceIdx
                    ? 'border-[#0a1222] bg-[#0a1222] text-[#38BDF8]'
                    : 'border-[#b9ab90] bg-[#fbf7ec] text-[#4f4639] hover:border-[#0a1222]'
                }`}
              >
                {piece.mediaType === 'video' ? (
                  <Film className="h-2.5 w-2.5" />
                ) : (
                  <ImageIcon className="h-2.5 w-2.5" />
                )}
                {CATEGORY_LABELS[piece.category]} #{idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-2.5 sm:mt-4 sm:gap-3">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="font-editorial text-[#1f1c18]">
            <p className="text-sm font-semibold italic leading-snug sm:text-base">
              No. {formattedNumber} / {activeItem.title}
            </p>
            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#4f4639] sm:text-xs">
              {activeItem.caption || 'Producción optimizada C.A Producciones'} · {year}.
            </p>
          </div>

          {hasBundleMeta && (
            <div className="rounded-lg border border-[#c7b89c] bg-[#fbf7ec]/90 px-2.5 py-2 text-[10px] leading-snug text-[#2f281f] sm:text-[11px]">
              {chapter.packageBundle && (
                <p className="flex items-center gap-1 font-semibold text-[#0a1222]">
                  <Layers className="h-3 w-3 shrink-0 text-[#0284c7]" />
                  {chapter.packageBundle}
                </p>
              )}
              {chapter.marketingSummary && (
                <p className="mt-0.5 text-[#5c503f]">{chapter.marketingSummary}</p>
              )}
            </div>
          )}

          {stackThumb && (
            <button
              type="button"
              onClick={handleCycleBundlePiece}
              className="ca-photo-stack group inline-flex cursor-pointer items-center gap-2.5 text-left"
              title={chapter.items.length > 1 ? 'Cambiar a otra pieza del paquete' : 'Ampliar producción'}
            >
              <div className="relative h-8 w-11 shrink-0 sm:h-9 sm:w-12">
                <span className="ca-photo-stack-card ca-photo-stack-card-1 absolute inset-0 rounded border-2 border-white bg-[#17263f] shadow" />
                <img
                  src={stackThumb.posterUrl || stackThumb.fileUrl}
                  alt=""
                  aria-hidden="true"
                  className="ca-photo-stack-card ca-photo-stack-card-2 relative h-full w-full rounded border-2 border-white object-cover shadow"
                />
              </div>
              <span className="font-editorial text-[11px] font-semibold italic text-[#3b3327] underline-offset-2 group-hover:underline sm:text-xs">
                {chapter.items.length > 1
                  ? `Paquete (${chapter.items.length} tomas · clic para alternar)`
                  : 'Ver en alta definición'}
              </span>
            </button>
          )}
        </div>

        <AlbumHangTag
          matchingService={matchingService}
          onInspect={() => onInspect(activeItem)}
        />
      </div>
    </article>
  );
}
