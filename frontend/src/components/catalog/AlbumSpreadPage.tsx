import { useEffect, useState } from 'react';
import { Film, Image as ImageIcon, Layers, Play } from 'lucide-react';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceItem,
} from '../../types/studio';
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
  const categoryLabel = CATEGORY_LABELS[activeItem.category] || activeItem.category;
  const formattedNumber = String(chapter.chapterNumber).padStart(2, '0');
  const year = activeItem.createdAt ? activeItem.createdAt.slice(0, 4) : '2026';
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
        <header className="flex items-baseline justify-between gap-2 border-b border-[#b9ab90] pb-2">
          <h3 className="font-display text-base font-bold tracking-tight text-[#1A1815] sm:text-xl">
            {chapter.clientName || activeItem.title}
          </h3>
          <span className="tabular-nums shrink-0 text-xs font-semibold text-[#5C4E37]">
            {formattedNumber} · {categoryLabel}
          </span>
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

            {activeItem.mediaType === 'video' && (
              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#0B121B]/80 text-[#F4EFE6] shadow-lg transition group-hover:scale-110 group-hover:bg-[#E09F4B] group-hover:text-[#0B121B]">
                <Play className="ml-0.5 h-5 w-5" />
              </span>
            )}
          </button>
        </div>

        {chapter.items.length > 1 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            {chapter.items.map((piece, idx) => (
              <button
                key={piece.id}
                type="button"
                onClick={() => setSelectedPieceIdx(idx)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                  idx === selectedPieceIdx
                    ? 'border-[#0B121B] bg-[#0B121B] text-[#E09F4B]'
                    : 'border-[#b9ab90] bg-[#fbf7ec] text-[#3F372B] hover:border-[#0B121B]'
                }`}
              >
                {piece.mediaType === 'video' ? (
                  <Film className="h-3.5 w-3.5" />
                ) : (
                  <ImageIcon className="h-3.5 w-3.5" />
                )}
                {CATEGORY_LABELS[piece.category]} #{idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <p className="font-display text-sm font-bold leading-snug text-[#1F1C18] sm:text-base">
            {activeItem.title}
          </p>
          <p className="line-clamp-2 text-xs leading-relaxed text-[#4A4134]">
            {activeItem.caption || 'Producción audiovisual Carlos Acosta'} · {year}.
          </p>

          {chapter.packageBundle && (
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2A4A65]">
              <Layers className="h-3.5 w-3.5 shrink-0" />
              <span>{chapter.packageBundle}</span>
            </p>
          )}

          {stackThumb && (
            <button
              type="button"
              onClick={handleCycleBundlePiece}
              className="ca-photo-stack group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 py-1 text-left"
              title={
                chapter.items.length > 1
                  ? 'Cambiar a otra pieza del paquete'
                  : 'Ampliar producción'
              }
            >
              <div className="relative h-8 w-11 shrink-0 sm:h-9 sm:w-12">
                <span className="ca-photo-stack-card ca-photo-stack-card-1 absolute inset-0 rounded border-2 border-white bg-[#131C28] shadow" />
                <img
                  src={stackThumb.posterUrl || stackThumb.fileUrl}
                  alt=""
                  aria-hidden="true"
                  className="ca-photo-stack-card ca-photo-stack-card-2 relative h-full w-full rounded border-2 border-white object-cover shadow"
                />
              </div>
              <span className="text-xs font-semibold text-[#3B3327] underline-offset-2 group-hover:underline">
                {chapter.items.length > 1
                  ? `Ver ${chapter.items.length} tomas del proyecto`
                  : 'Ampliar en alta definición'}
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
