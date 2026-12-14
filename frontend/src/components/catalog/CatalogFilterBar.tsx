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
    <div className="curatorial-card mb-8 space-y-4 rounded-2xl p-4 sm:p-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="catalogSearch"
            name="catalogSearch"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Buscar cliente, paquete, drone o producción…"
            className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-slate-500"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-1 flex items-center rounded-full border border-[#38BDF8]/30 bg-[#04060A]/85 p-1">
            {(
              [
                ['album', 'Álbum Virtual', BookOpen],
                ['grid', 'Ver en Tarjetas', LayoutGrid],
              ] as const
            ).map(([mode, label, Icon]) => (
              <button
                key={mode}
                type="button"
                onClick={() => onViewModeChange(mode)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === mode
                    ? 'bg-[#38BDF8] text-[#04060A]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </button>
            ))}
          </div>

          {(
            [
              ['all', 'Todo', null],
              ['image', 'Fotos WebP', ImageIcon],
              ['video', 'Videos MP4', Film],
            ] as const
          ).map(([kind, label, Icon]) => (
            <button
              key={kind}
              type="button"
              onClick={() => onMediaKindChange(kind)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition ${
                mediaKind === kind
                  ? 'bg-white text-[#04060A]'
                  : 'border border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/35'
              }`}
            >
              {Icon && <Icon className="h-3.5 w-3.5" />}
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        className="flex flex-wrap gap-2 border-t border-white/10 pt-4"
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
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition ${
                active
                  ? 'bg-[#38BDF8] text-[#04060A]'
                  : 'border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#38BDF8]/50'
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
