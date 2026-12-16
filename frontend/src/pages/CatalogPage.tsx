import { useEffect, useMemo, useState } from 'react';
import { Calendar } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { CatalogFilterBar } from '../components/catalog/CatalogFilterBar';
import { PhotoAlbum3D } from '../components/catalog/PhotoAlbum3D';
import { PortfolioLightbox } from '../components/catalog/PortfolioLightbox';
import { PageAtmosphericHeader } from '../components/common/PageAtmosphericHeader';
import { PortfolioGallery } from '../components/PortfolioGallery';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceCategory,
  type ServiceItem,
} from '../types/studio';

interface CatalogPageProps {
  items: PortfolioItem[];
  services: ServiceItem[];
}

const VALID_CATS = new Set<string>(['all', 'drone', 'fotografia', 'video', 'eventos', 'marketing']);

export function CatalogPage({ items, services }: CatalogPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';
  const [category, setCategory] = useState<ServiceCategory | 'all'>(
    VALID_CATS.has(initialCat) ? (initialCat as ServiceCategory | 'all') : 'all',
  );
  const [mediaKind, setMediaKind] = useState<'all' | 'image' | 'video'>('all');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'album' | 'grid'>('album');
  const [albumFullscreen, setAlbumFullscreen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('cat');
    if (paramCat && VALID_CATS.has(paramCat)) {
      setCategory(paramCat as ServiceCategory | 'all');
    }
  }, [searchParams]);

  const handleCategoryChange = (next: ServiceCategory | 'all') => {
    setCategory(next);
    if (next === 'all') searchParams.delete('cat');
    else searchParams.set('cat', next);
    setSearchParams(searchParams, { replace: true });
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
        (item.clientName && item.clientName.toLowerCase().includes(normalized)) ||
        (item.packageBundle && item.packageBundle.toLowerCase().includes(normalized)) ||
        CATEGORY_LABELS[item.category].toLowerCase().includes(normalized)
      );
    });
  }, [category, items, mediaKind, query]);

  return (
    <div className="min-h-screen">
      <PageAtmosphericHeader
        compact
        title="Catálogo de Producciones"
        subtitle="Recorre nuestros trabajos reales por proyecto en el álbum interactivo o explóralos todos en tarjetas."
        actions={
          <Link
            to="/agendar"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#E09F4B] px-6 py-2.5 text-sm font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
          >
            <Calendar className="h-4 w-4" />
            Cotizar paquete
          </Link>
        }
      />

      <section className="relative z-20 mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-8">
        <CatalogFilterBar
          query={query}
          viewMode={viewMode}
          mediaKind={mediaKind}
          category={category}
          onQueryChange={setQuery}
          onViewModeChange={setViewMode}
          onMediaKindChange={setMediaKind}
          onCategoryChange={handleCategoryChange}
        />

        {viewMode === 'album' ? (
          <PhotoAlbum3D
            items={filtered}
            services={services}
            isFullscreen={albumFullscreen}
            onToggleFullscreen={() => setAlbumFullscreen((prev) => !prev)}
            onSwitchToGrid={() => setViewMode('grid')}
            onSelectItem={setSelectedItem}
          />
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
