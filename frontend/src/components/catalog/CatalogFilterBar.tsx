import { BookOpen, Film, Image as ImageIcon, LayoutGrid, Search } from 'lucide-react';
import { CATEGORY_LABELS, type ServiceCategory } from '../../types/studio';

const FILTER_OPTIONS: Array<ServiceCategory | 'all'> = [
  'all',
  'drone',
  'fotografia',
  'video',
  'eventos',
  'marketing',
];

interface CatalogFilterBarProps {
  query: string;
  viewMode: 'album' | 'grid';
  mediaKind: 'all' | 'image' | 'video';
  category: ServiceCategory | 'all';
  onQueryChange: (next: string) => void;
  onViewModeChange: (next: 'album' | 'grid') => void;
  onMediaKindChange: (next: 'all' | 'image' | 'video') => void;
  onCategoryChange: (next: ServiceCategory | 'all') => void;
}

export function CatalogFilterBar({
  query,
  viewMode,
  mediaKind,
  category,
  onQueryChange,
  onViewModeChange,
  onMediaKindChange,
  onCategoryChange,
}: CatalogFilterBarProps) {
  return (
    <div className="curatorial-card mb-6 space-y-4 rounded-2xl p-4 sm:mb-8 sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9AA9BD]" />
          <input
            id="catalogSearch"
            name="catalogSearch"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar cliente, paquete, drone o producción…"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 py-2.5 pl-11 pr-4 text-sm text-[#F4EFE6] placeholder:text-[#7E8EA3]"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center rounded-full border border-white/15 bg-[#0B121B]/90 p-1">
            {(
              [
                ['album', 'Álbum', BookOpen],
                ['grid', 'Tarjetas', LayoutGrid],
              ] as const
            ).map(([mode, label, Icon]) => (
              <button
                key={mode}
                type="button"
                onClick={() => onViewModeChange(mode)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  viewMode === mode
                    ? 'bg-[#E09F4B] text-[#0B121B]'
                    : 'text-[#C6D0DF] hover:text-[#F4EFE6]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </button>
            ))}
          </div>

          {(
            [
              ['all', 'Todo', null],
              ['image', 'Fotos', ImageIcon],
              ['video', 'Videos', Film],
            ] as const
          ).map(([kind, label, Icon]) => (
            <button
              key={kind}
              type="button"
              onClick={() => onMediaKindChange(kind)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
                mediaKind === kind
                  ? 'bg-[#F4EFE6] text-[#0B121B]'
                  : 'border border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:border-white/35 hover:text-[#F4EFE6]'
              }`}
            >
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2 border-t border-white/10 pt-3.5"
        role="tablist"
        aria-label="Categorías del catálogo"
      >
        {FILTER_OPTIONS.map((opt) => {
          const active = category === opt;
          return (
            <button
              key={opt}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(opt)}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition ${
                active
                  ? 'bg-[#6FAED4] font-semibold text-[#0B121B]'
                  : 'border border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:border-[#6FAED4]/55 hover:text-[#F4EFE6]'
              }`}
            >
              {CATEGORY_LABELS[opt]}
            </button>
          );
        })}
      </div>
    </div>
  );
}
