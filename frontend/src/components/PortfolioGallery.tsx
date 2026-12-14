import { useState } from 'react';
import { Expand, Film, Image as ImageIcon, Play } from 'lucide-react';
import { CATEGORY_LABELS, type PortfolioItem, type ServiceCategory } from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { formatBytesCompact } from '../utils/format';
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
      className={hideHeader ? 'relative z-20' : 'relative z-20 mx-auto max-w-7xl px-6 py-20'}
    >
      {!hideHeader && (
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-tech text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
              Archivo Optimizado · WebP &amp; MP4 FastStart
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Portafolio del Estudio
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
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-[#38BDF8] text-[#04060A]'
                      : 'border border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#38BDF8]/50'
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
        <div className="curatorial-card rounded-2xl p-12 text-center">
          <p className="text-base text-slate-300">
            No encontramos piezas con ese filtro. Prueba otra categoría o sube nuevo contenido desde
            el CMS.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const previewSrc =
              item.mediaType === 'video'
                ? item.posterUrl || assetUrl('/assets/aerial-night-plate.webp')
                : item.fileUrl;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpen(item)}
                className="curatorial-card group overflow-hidden rounded-2xl text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#060910]">
                  <img
                    src={previewSrc}
                    alt={item.title}
                    width={1344}
                    height={768}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060A]/90 via-transparent to-transparent" />

                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="font-tech inline-flex items-center gap-1.5 rounded-full bg-[#04060A]/80 px-3 py-1 text-[11px] uppercase text-[#38BDF8] backdrop-blur-md">
                      {item.mediaType === 'video' ? (
                        <Film className="h-3 w-3" />
                      ) : (
                        <ImageIcon className="h-3 w-3" />
                      )}
                      {item.mediaType === 'video' ? 'MP4 H.264' : 'WEBP'}
                    </span>
                    <span className="font-tech rounded-full bg-[#04060A]/80 px-2.5 py-1 text-[11px] text-slate-300 backdrop-blur-md">
                      {formatBytesCompact(item.optimizedBytes)}
                    </span>
                  </div>

                  <span className="absolute bottom-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#04060A]/80 text-white backdrop-blur-md transition group-hover:border-[#38BDF8] group-hover:bg-[#38BDF8] group-hover:text-[#04060A]">
                    {item.mediaType === 'video' ? (
                      <Play className="h-4 w-4 fill-current" />
                    ) : (
                      <Expand className="h-4 w-4" />
                    )}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-tech text-[11px] uppercase tracking-wider text-[#38BDF8]">
                      {CATEGORY_LABELS[item.category]}
                    </span>
                    {item.clientName && (
                      <span className="max-w-[160px] truncate rounded-full border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2.5 py-0.5 font-tech text-[10px] text-[#FBBF24]">
                        {item.clientName}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-white">{item.title}</h3>
                  {item.packageBundle && (
                    <p className="mt-1 truncate font-tech text-[11px] text-sky-200/80">
                      {item.packageBundle}
                    </p>
                  )}
                  {item.caption && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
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
