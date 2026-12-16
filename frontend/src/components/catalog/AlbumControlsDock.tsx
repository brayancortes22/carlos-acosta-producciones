import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2 } from 'lucide-react';
import type { AlbumProjectChapter } from './albumChapters';

interface AlbumControlsDockProps {
  chapters: AlbumProjectChapter[];
  activeStartIdx: number;
  activeEndIdx: number;
  pageIndicator: string;
  progressPercent: number;
  canGoPrev: boolean;
  canGoNext: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onJumpToChapter: (index: number) => void;
  onToggleFullscreen: () => void;
  onSwitchToGrid: () => void;
}

export function AlbumControlsDock({
  chapters,
  activeStartIdx,
  activeEndIdx,
  pageIndicator,
  progressPercent,
  canGoPrev,
  canGoNext,
  isFullscreen,
  onPrev,
  onNext,
  onJumpToChapter,
  onToggleFullscreen,
  onSwitchToGrid,
}: AlbumControlsDockProps) {
  return (
    <div className="mt-4 space-y-3 px-1 sm:mt-5">
      {chapters.length > 1 && (
        <div
          aria-label="Seleccionar proyecto o capítulo del álbum"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {chapters.map((chapter, idx) => {
            const isVisibleOnSpread = idx >= activeStartIdx && idx <= activeEndIdx;
            return (
              <button
                key={chapter.key}
                type="button"
                onClick={() => onJumpToChapter(idx)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition ${
                  isVisibleOnSpread
                    ? 'border-[#E09F4B] bg-[#E09F4B]/18 text-[#F4EFE6]'
                    : 'border-white/15 bg-[#0B121B]/85 text-[#C6D0DF] hover:border-white/35 hover:text-[#F4EFE6]'
                }`}
              >
                <span className="tabular-nums font-bold text-[#E09F4B]">
                  {String(chapter.chapterNumber).padStart(2, '0')}
                </span>
                <span>{chapter.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canGoPrev}
            aria-label="Página anterior del álbum"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#0B121B] text-[#F4EFE6] transition hover:border-[#E09F4B] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label="Siguiente página del álbum"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-[#0B121B] text-[#F4EFE6] transition hover:border-[#E09F4B] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="min-w-[180px] max-w-md flex-1 text-center">
          <p className="tabular-nums text-xs font-medium text-[#C6D0DF]">
            {pageIndicator} ·{' '}
            {isFullscreen ? 'Usa flechas o desliza las hojas' : 'Desliza o arrastra para hojear'}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/12">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6FAED4] to-[#E09F4B] transition-all duration-500"
              style={{ width: `${Math.min(100, progressPercent)}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isFullscreen && (
            <button
              type="button"
              onClick={onSwitchToGrid}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-white/18 bg-[#0B121B] px-4 py-2 text-xs font-semibold text-[#C6D0DF] transition hover:border-[#6FAED4] hover:text-[#F4EFE6]"
            >
              <LayoutGrid className="h-4 w-4 text-[#6FAED4]" />
              Tarjetas
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#E09F4B]/55 bg-[#0B121B] px-4 py-2 text-xs font-semibold text-[#E09F4B] transition hover:bg-[#E09F4B] hover:text-[#0B121B]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-4 w-4" />
                Reducir vista
              </>
            ) : (
              <>
                <Maximize2 className="h-4 w-4" />
                Ver álbum completo
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
