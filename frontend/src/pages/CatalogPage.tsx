import { useEffect, useMemo, useState } from 'react';
import { Calendar, Film, Globe, Image as ImageIcon, LayoutGrid, Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { PhotoSphere3D } from '../components/catalog/PhotoSphere3D';
import { PortfolioLightbox } from '../components/catalog/PortfolioLightbox';
import { PageAtmosphericHeader } from '../components/common/PageAtmosphericHeader';
import { PortfolioGallery } from '../components/PortfolioGallery';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceCategory,
} from '../types/studio';

interface CatalogPageProps {
  items: PortfolioItem[];
}

const FILTER_OPTIONS: Array<ServiceCategory | 'all'> = [
  'all',
  'drone',
  'fotografia',
  'video',
  'eventos',
  'marketing',
];

export function CatalogPage({ items }: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('cat') as ServiceCategory | 'all') || 'all';
  const [category, setCategory] = useState<ServiceCategory | 'all'>(
    FILTER_OPTIONS.includes(initialCat) ? initialCat : 'all',
  );
  const [mediaKind, setMediaKind] = useState<'all' | 'image' | 'video'>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'sphere'>('grid');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('cat') as ServiceCategory | 'all' | null;
    if (paramCat && FILTER_OPTIONS.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (next: ServiceCategory | 'all') => {
    setCategory(next);
    if (next === 'all') {
      searchParams.delete('cat');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ cat: next }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (mediaKind !== 'all' && item.mediaType !== mediaKind) return false;
      if (!normalized) return true;
      return (
        item.title.toLowerCase().includes(normalized) ||
        item.caption.toLowerCase().includes(normalized) ||
        CATEGORY_LABELS[item.category].toLowerCase().includes(normalized)
      );
    });
  }, [category, items, mediaKind, query]);

  return (
    <div className="min-h-screen">
      <PageAtmosphericHeader
        stageNumber="01"
        eyebrow="C.A Producciones · Galería & Esfera 3D"
        title="Catálogo de"
        accentWord="Fotos & Cine 4K"
        subtitle="Archivo visual curado de fotografía profesional, tomas aéreas con drones y campañas audiovisuales optimizadas en WebP y MP4 FastStart."
        actions={
          <>
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'sphere' ? 'grid' : 'sphere')}
              className="specular-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#38BDF8]"
            >
              {viewMode === 'sphere' ? (
                <>
                  <LayoutGrid className="h-4 w-4 text-[#38BDF8]" />
                  Cambiar a Cuadrícula
                </>
              ) : (
                <>
                  <Globe className="h-4 w-4 text-[#38BDF8]" />
                  Explorar en Esfera 3D
                </>
              )}
            </button>
            <Link
              to="/agendar"
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#04060A] transition hover:bg-[#7DD3FC]"
            >
              <Calendar className="h-4 w-4" />
              Cotizar una producción similar
            </Link>
          </>
        }
      />

      <section className="relative z-20 mx-auto max-w-7xl px-6 py-12">
        <div className="curatorial-card mb-10 space-y-5 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="catalogSearch"
                name="catalogSearch"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar toma, evento, drone o descripción…"
                className="w-full rounded-xl border border-white/15 bg-[#04060A]/85 py-3 pl-11 pr-4 text-sm text-white placeholder:text-slate-500"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <div className="mr-2 flex items-center rounded-full border border-white/15 bg-[#04060A]/70 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    viewMode === 'grid' ? 'bg-[#38BDF8] text-[#04060A]' : 'text-slate-300'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" /> Cuadrícula
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('sphere')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition ${
                    viewMode === 'sphere' ? 'bg-[#38BDF8] text-[#04060A]' : 'text-slate-300'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" /> Esfera 3D
                </button>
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
                  onClick={() => setMediaKind(kind)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition ${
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
                  onClick={() => handleCategoryChange(opt)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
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

        {viewMode === 'sphere' ? (
          <PhotoSphere3D items={filtered} onSelectItem={setSelectedItem} />
        ) : (
          <PortfolioGallery
            items={filtered}
            hideHeader
            onSelectExternal={setSelectedItem}
          />
        )}
      </section>

      <PortfolioLightbox
        items={filtered}
        activeItem={selectedItem}
        onSelect={setSelectedItem}
      />
    </div>
  );
}
