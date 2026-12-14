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
          aria-label="Seleccionar nivel o paquete del álbum"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          {chapters.map((chapter, idx) => {
            const isVisibleOnSpread = idx >= activeStartIdx && idx <= activeEndIdx;
            return (
              <button
                key={chapter.key}
                type="button"
                onClick={() => onJumpToChapter(idx)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-tech text-[10px] uppercase tracking-wider transition ${
                  isVisibleOnSpread
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#7DD3FC] shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                    : 'border-white/10 bg-[#0A1222]/80 text-slate-400 hover:border-white/30 hover:text-slate-200'
                }`}
              >
                <span className="font-bold text-[#FBBF24]">
                  {String(chapter.chapterNumber).padStart(2, '0')}
                </span>
                <span className="max-w-[125px] truncate">{chapter.label}</span>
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
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0A1222] text-white transition hover:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label="Siguiente página del álbum"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#0A1222] text-white transition hover:border-[#38BDF8] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="min-w-[180px] max-w-md flex-1 text-center">
          <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-slate-300 sm:text-[11px]">
            {pageIndicator} //{' '}
            {isFullscreen
              ? 'DESLIZA EN TRACKPAD O ARRASTRA LA ESQUINA'
              : 'DESLIZA O ARRASTRA PARA HOJEAR'}
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#FBBF24] transition-all duration-500"
              style={{ width: `${Math.min(100, progressPercent)}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!isFullscreen && (
            <button
              type="button"
              onClick={onSwitchToGrid}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#0A1222] px-3.5 py-2 font-tech text-[11px] uppercase tracking-wider text-slate-200 transition hover:border-[#38BDF8] hover:text-white"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-[#38BDF8]" />
              Tarjetas
            </button>
          )}
          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#38BDF8]/40 bg-[#0A1222] px-4 py-2 font-tech text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8] transition hover:bg-[#38BDF8] hover:text-[#04060A]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" />
                Reducir vista
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" />
                Ver álbum completo
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
