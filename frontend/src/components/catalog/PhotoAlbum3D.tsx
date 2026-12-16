import { useEffect, useMemo, useRef, useState } from 'react';
import type { PortfolioItem, ServiceItem } from '../../types/studio';
import { buildAlbumChapters } from './albumChapters';
import { AlbumControlsDock } from './AlbumControlsDock';
import { AlbumFullscreenShell } from './AlbumFullscreenShell';
import { AlbumSpreadPage } from './AlbumSpreadPage';
import { useAlbumCornerDrag } from './useAlbumCornerDrag';
import { useAlbumViewportAndEscape } from './useAlbumViewportAndEscape';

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
  const isMobile = useAlbumViewportAndEscape(isFullscreen, onToggleFullscreen);
  const [pageCursor, setPageCursor] = useState(0);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev' | null>(null);
  const timerRef = useRef<number | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  const chapters = useMemo(() => buildAlbumChapters(items), [items]);
  const stepSize = isMobile ? 1 : 2;
  const totalChapters = Math.max(chapters.length, 1);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    setPageCursor(0);
  }, [chapters.length, stepSize]);

  const maxCursor = Math.max(0, chapters.length - stepSize);
  const clampedCursor = Math.min(pageCursor, maxCursor);
  const leftChapter = chapters[clampedCursor];
  const rightChapter =
    !isMobile && chapters.length > 1 ? (chapters[clampedCursor + 1] ?? null) : null;
  const activeEndIdx = rightChapter ? clampedCursor + 1 : clampedCursor;

  const advanceCursor = (nextIndex: number, dir: 'next' | 'prev') => {
    if (flipDirection || chapters.length <= 1) return;
    setFlipDirection(dir);
    timerRef.current = window.setTimeout(() => {
      setPageCursor(Math.max(0, Math.min(maxCursor, nextIndex)));
      setFlipDirection(null);
    }, 380);
  };

  const turnPage = (dir: 'next' | 'prev') => {
    if (flipDirection || chapters.length <= 1) return;
    if (dir === 'next' && clampedCursor >= maxCursor) {
      advanceCursor(0, 'next');
      return;
    }
    if (dir === 'prev' && clampedCursor <= 0) return;
    const target =
      dir === 'next'
        ? Math.min(maxCursor, clampedCursor + stepSize)
        : Math.max(0, clampedCursor - stepSize);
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
      <div className="curatorial-card rounded-2xl p-10 text-center text-[#C6D0DF]">
        No hay producciones en esta categoría para mostrar en el álbum.
      </div>
    );
  }

  const findService = (cat: PortfolioItem['category']) => services.find((s) => s.category === cat);
  const handleJump = (idx: number) => {
    const snapped = Math.min(maxCursor, isMobile ? idx : Math.floor(idx / 2) * 2);
    if (snapped !== clampedCursor) {
      advanceCursor(snapped, snapped > clampedCursor ? 'next' : 'prev');
    }
  };

  const progressPercent = Math.round(((activeEndIdx + 1) / totalChapters) * 100);
  const pageIndicator = rightChapter
    ? `Hoja ${clampedCursor + 1}–${clampedCursor + 2} de ${totalChapters}`
    : `Hoja ${clampedCursor + 1} de ${totalChapters}`;

  return (
    <AlbumFullscreenShell
      isFullscreen={isFullscreen}
      onClose={onToggleFullscreen}
      onWheel={isFullscreen ? sheetSwipeBind.onWheel : undefined}
    >
      <div
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') turnPage('next');
          if (e.key === 'ArrowLeft') turnPage('prev');
        }}
        {...sheetSwipeBind}
        className={`ca-album-table focus-visible:outline-2 focus-visible:outline-[#E09F4B] ${
          isFullscreen ? 'is-fullscreen mx-auto my-auto w-full max-w-6xl !p-4 sm:!p-5' : ''
        }`}
      >
        <div ref={bookRef} className="ca-book-cover">
          <div className="ca-book-spine" aria-hidden="true" />
          {leftChapter && (
            <AlbumSpreadPage
              chapter={leftChapter}
              side="left"
              matchingService={findService(leftChapter.leadItem.category)}
              secondaryItems={items
                .filter((x) => !leftChapter.items.some((c) => c.id === x.id))
                .slice(0, 2)}
              onInspect={onSelectItem}
            />
          )}
          {rightChapter && (
            <AlbumSpreadPage
              chapter={rightChapter}
              side="right"
              matchingService={findService(rightChapter.leadItem.category)}
              secondaryItems={items
                .filter((x) => !rightChapter.items.some((c) => c.id === x.id))
                .slice(0, 2)}
              onInspect={onSelectItem}
            />
          )}
          {dragState?.dir === 'next' && (
            <div
              aria-hidden="true"
              className="ca-drag-turn-sheet"
              style={{ transform: `rotateY(${(-dragState.progress * 180).toFixed(1)}deg)` }}
            />
          )}
          {dragState?.dir === 'prev' && (
            <div
              aria-hidden="true"
              className="ca-drag-turn-sheet-prev"
              style={{ transform: `rotateY(${(dragState.progress * 180).toFixed(1)}deg)` }}
            />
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
    </AlbumFullscreenShell>
  );
}
