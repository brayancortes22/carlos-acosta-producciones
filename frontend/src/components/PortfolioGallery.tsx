import { useState } from 'react';
import { Expand, Film, Image as ImageIcon, Play } from 'lucide-react';
import { CATEGORY_LABELS, type PortfolioItem, type ServiceCategory } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { PortfolioLightbox } from './catalog/PortfolioLightbox';

interface PortfolioGalleryProps {
  items: PortfolioItem[];
  hideHeader?: boolean;
  onSelectExternal?: (item: PortfolioItem) => void;
}

const FILTER_OPTIONS: Array<ServiceCategory | 'all'> = [
  'all',
  'drone',
  'fotografia',
  'video',
  'eventos',
  'marketing',
];

export function PortfolioGallery({
  items,
  hideHeader = false,
  onSelectExternal,
}: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const visibleItems =
    hideHeader || selectedCategory === 'all'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const handleOpen = (item: PortfolioItem) => {
    if (onSelectExternal) {
      onSelectExternal(item);
      return;
    }
    setActiveItem(item);
  };

  return (
    <section
      id="portafolio"
      className={hideHeader ? 'relative z-20' : 'relative z-20 mx-auto max-w-7xl px-6 py-16'}
    >
      {!hideHeader && (
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
              Archivo del Estudio
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl">
              Portafolio de Producciones
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filtrar portafolio">
            {FILTER_OPTIONS.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-[#6FAED4] font-semibold text-[#0B121B]'
                      : 'border border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:border-[#6FAED4]/55'
                  }`}
                >
                  {CATEGORY_LABELS[category]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {visibleItems.length === 0 ? (
        <div className="curatorial-card rounded-2xl p-10 text-center">
          <p className="text-base text-[#C6D0DF]">
            No encontramos piezas con ese filtro. Prueba con otra categoría o búsqueda.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const previewSrc =
              item.mediaType === 'video'
                ? item.posterUrl || assetUrl('/assets/aerial-night-mobile.webp')
                : item.fileUrl;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpen(item)}
                className="curatorial-card group min-h-[44px] cursor-pointer overflow-hidden rounded-2xl text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#0B121B]">
                  <img
                    src={previewSrc}
                    alt={item.title}
                    width={1344}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B121B]/85 via-transparent to-transparent" />

                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B121B]/85 px-3 py-1 text-xs font-medium text-[#F4EFE6] backdrop-blur-md">
                    {item.mediaType === 'video' ? (
                      <Film className="h-3.5 w-3.5 text-[#E09F4B]" />
                    ) : (
                      <ImageIcon className="h-3.5 w-3.5 text-[#6FAED4]" />
                    )}
                    {item.mediaType === 'video' ? 'Video 4K' : 'Fotografía'}
                  </span>

                  <span className="absolute bottom-3 right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#0B121B]/85 text-[#F4EFE6] backdrop-blur-md transition group-hover:border-[#E09F4B] group-hover:bg-[#E09F4B] group-hover:text-[#0B121B]">
                    {item.mediaType === 'video' ? (
                      <Play className="h-4 w-4 fill-current" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#6FAED4]">
                      {CATEGORY_LABELS[item.category]}
                    </span>
                    {item.clientName && (
                      <span className="rounded-full border border-[#E09F4B]/35 bg-[#E09F4B]/10 px-2.5 py-0.5 text-xs font-medium text-[#E09F4B]">
                        {item.clientName}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-[#F4EFE6]">
                    {item.title}
                  </h3>
                  {item.packageBundle && (
                    <p className="mt-1 text-xs font-medium text-[#C6D0DF]">{item.packageBundle}</p>
                  )}
                  {item.caption && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9AA9BD]">
                      {item.caption}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {!onSelectExternal && (
        <PortfolioLightbox
          items={visibleItems}
          activeItem={activeItem}
          onSelect={setActiveItem}
        />
      )}
    </section>
  );
}
