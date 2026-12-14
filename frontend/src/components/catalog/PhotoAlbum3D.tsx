import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { PortfolioItem, ServiceItem } from '../../types/studio';
import { buildAlbumChapters } from './albumChapters';
import { AlbumControlsDock } from './AlbumControlsDock';
import { AlbumSpreadPage } from './AlbumSpreadPage';
import { useAlbumCornerDrag } from './useAlbumCornerDrag';

interface PhotoAlbum3DProps {
  items: PortfolioItem[];
  services: ServiceItem[];
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
  onSwitchToGrid?: () => void;
  onSelectItem: (item: PortfolioItem) => void;
}

export function PhotoAlbum3D({
  items,
  services,
  isFullscreen = false,
  onToggleFullscreen,
  onSwitchToGrid,
  onSelectItem,
}: PhotoAlbum3DProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false,
  );
  const [pageCursor, setPageCursor] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const timerRef = useRef<number | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  const chapters = useMemo(() => buildAlbumChapters(items), [items]);
  const stepSize = isMobile ? 1 : 2;
  const totalChapters = Math.max(chapters.length, 1);

  useEffect(() => {
    const updateMedia = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', updateMedia);
    return () => {
      window.removeEventListener('resize', updateMedia);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onToggleFullscreen) onToggleFullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullscreen, onToggleFullscreen]);

  useEffect(() => {
    setPageCursor(0);
  }, [chapters.length, stepSize]);

  const maxCursor = Math.max(0, chapters.length - stepSize);
  const clampedCursor = Math.min(pageCursor, maxCursor);
  const leftChapter = chapters[clampedCursor];
  const rightChapter =
    !isMobile && chapters.length > 1 ? chapters[clampedCursor + 1] ?? null : null;
  const activeEndIdx = rightChapter ? clampedCursor + 1 : clampedCursor;

  const advanceCursor = (nextIndex: number, dir: 'next' | 'prev') => {
    if (flipDirection || chapters.length <= 1) return;
    setFlipDirection(dir);
    timerRef.current = window.setTimeout(() => {
      setPageCursor(Math.max(0, Math.min(maxCursor, nextIndex)));
      setFlipDirection(null);
    }, 420);
  };

  const turnPage = (dir: 'next' | 'prev') => {
    if (flipDirection || chapters.length <= 1) return;
    if (dir === 'next' && clampedCursor >= maxCursor) {
      advanceCursor(0, 'next');
      return;
    }
    if (dir === 'prev' && clampedCursor <= 0) return;
    const target =
      dir === 'next' ? Math.min(maxCursor, clampedCursor + stepSize) : Math.max(0, clampedCursor - stepSize);
    advanceCursor(target, dir);
  };

  const { dragState, cornerBind, sheetSwipeBind } = useAlbumCornerDrag(
    bookRef,
    Boolean(flipDirection) || chapters.length <= 1,
    clampedCursor > 0,
    isFullscreen,
    turnPage,
  );

  if (chapters.length === 0) {
    return (
      <div className="curatorial-card rounded-2xl p-12 text-center text-slate-300">
        No hay producciones en esta categoría para mostrar en el álbum.
      </div>
    );
  }

  const findService = (cat: PortfolioItem['category']) => services.find((s) => s.category === cat);
  const handleJump = (idx: number) => {
    const snapped = Math.min(maxCursor, isMobile ? idx : Math.floor(idx / 2) * 2);
    if (snapped !== clampedCursor) advanceCursor(snapped, snapped > clampedCursor ? 'next' : 'prev');
  };

  const progressPercent = Math.round(((activeEndIdx + 1) / totalChapters) * 100);
  const pageIndicator = rightChapter
    ? `HOJA ${clampedCursor + 1}–${clampedCursor + 2} DE ${totalChapters}`
    : `HOJA ${clampedCursor + 1} DE ${totalChapters}`;

  const wrapperClass = isFullscreen
    ? 'fixed inset-0 z-[120] flex flex-col justify-start overflow-y-auto bg-[#03060E]/97 px-3 py-4 sm:px-8 sm:py-5 lg:justify-center'
    : '';

  const albumContent = (
    <div className={wrapperClass} onWheel={isFullscreen ? sheetSwipeBind.onWheel : undefined}>
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') turnPage('next');
          if (e.key === 'ArrowLeft') turnPage('prev');
        }}
        {...sheetSwipeBind}
        className={`ca-album-table focus-visible:outline-2 focus-visible:outline-[#38BDF8] ${
          isFullscreen ? 'is-fullscreen mx-auto my-auto w-full max-w-6xl !p-4 sm:!p-5' : ''
        }`}
      >
        {isFullscreen && (
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#38BDF8] sm:text-[11px]">
              MODO ÁLBUM COMPLETO · DESLIZA EN TRACKPAD O ARRASTRA LAS HOJAS
            </p>
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-tech text-[11px] uppercase tracking-wider text-white transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <X className="h-3.5 w-3.5" />
              Cerrar (Esc)
            </button>
          </div>
        )}

        <div ref={bookRef} className="ca-book-cover">
          <div className="ca-book-spine" aria-hidden="true" />
          {leftChapter && (
            <AlbumSpreadPage
              chapter={leftChapter}
              side="left"
              matchingService={findService(leftChapter.leadItem.category)}
              secondaryItems={items.filter((x) => !leftChapter.items.some((c) => c.id === x.id)).slice(0, 2)}
              onInspect={onSelectItem}
            />
          )}
          {rightChapter && (
            <AlbumSpreadPage
              chapter={rightChapter}
              side="right"
              matchingService={findService(rightChapter.leadItem.category)}
              secondaryItems={items.filter((x) => !rightChapter.items.some((c) => c.id === x.id)).slice(0, 2)}
              onInspect={onSelectItem}
            />
          )}
          {dragState?.dir === 'next' && (
            <div aria-hidden="true" className="ca-drag-turn-sheet" style={{ transform: `rotateY(${(-dragState.progress * 180).toFixed(1)}deg)` }} />
          )}
          {dragState?.dir === 'prev' && (
            <div aria-hidden="true" className="ca-drag-turn-sheet-prev" style={{ transform: `rotateY(${(dragState.progress * 180).toFixed(1)}deg)` }} />
          )}
          {flipDirection === 'next' && <div aria-hidden="true" className="ca-flip-sheet-next" />}
          {flipDirection === 'prev' && <div aria-hidden="true" className="ca-flip-sheet-prev" />}
          {chapters.length > 1 && (
            <button
              type="button"
              {...cornerBind}
              aria-label="Arrastrar o pulsar esquina inferior derecha para pasar la hoja"
              title="Arrastra o haz clic para pasar página"
              className={`ca-page-curl ${dragState ? 'is-dragging' : ''}`}
            />
          )}
        </div>

        <AlbumControlsDock
          chapters={chapters}
          activeStartIdx={clampedCursor}
          activeEndIdx={activeEndIdx}
          pageIndicator={pageIndicator}
          progressPercent={progressPercent}
          canGoPrev={clampedCursor > 0}
          canGoNext={chapters.length > 1}
          isFullscreen={isFullscreen}
          onPrev={() => turnPage('prev')}
          onNext={() => turnPage('next')}
          onJumpToChapter={handleJump}
          onToggleFullscreen={() => onToggleFullscreen?.()}
          onSwitchToGrid={() => onSwitchToGrid?.()}
        />
      </div>
    </div>
  );

  return isFullscreen && typeof document !== 'undefined'
    ? createPortal(albumContent, document.body)
    : albumContent;
}
