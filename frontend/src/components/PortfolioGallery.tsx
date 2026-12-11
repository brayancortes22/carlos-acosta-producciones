import { useState } from 'react';
import { Expand, Film, Image as ImageIcon, Play, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  type PortfolioItem,
  type ServiceCategory,
} from '../types/studio';
import { formatBytesCompact } from '../utils/format';

interface PortfolioGalleryProps {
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

export function PortfolioGallery({ items }: PortfolioGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'all'>('all');
  const [activeItem, setActiveItem] = useState<PortfolioItem | null>(null);

  const visibleItems =
    selectedCategory === 'all'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="portafolio"
      className="relative z-20 mx-auto max-w-7xl px-6 py-24 sm:py-28"
    >
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-tech text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            Archivo Optimizado · WebP & MP4 FastStart
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Portafolio del Estudio
          </h2>
          <p className="mt-3 max-w-xl text-sm text-slate-300">
            Cada fotografía y video subido desde el panel de Carlos Acosta se comprime
            automáticamente para carga instantánea sin perder nitidez.
          </p>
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

      {visibleItems.length === 0 ? (
        <div className="curatorial-card rounded-2xl p-12 text-center">
          <p className="text-base text-slate-300">
            Aún no hay piezas publicadas en esta categoría. Carlos puede subir nuevas tomas desde
            el CMS en segundos.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const previewSrc =
              item.mediaType === 'video'
                ? item.posterUrl || '/assets/aerial-night-plate.webp'
                : item.fileUrl;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                className="curatorial-card group overflow-hidden rounded-2xl text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#060910]">
                  <img
                    src={previewSrc}
                    alt={item.title}
                    width={1344}
                    height={768}
                    loading="lazy"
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
                  <span className="font-tech text-[11px] uppercase tracking-wider text-[#38BDF8]">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <h3 className="font-display mt-1 text-lg font-bold text-white">{item.title}</h3>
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

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="specular-glass relative w-full max-w-4xl overflow-hidden rounded-2xl p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="font-tech text-xs uppercase tracking-widest text-[#38BDF8]">
                  {CATEGORY_LABELS[activeItem.category]}
                </span>
                <h3 className="font-display text-xl font-bold text-white">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Cerrar vista previa"
                onClick={() => setActiveItem(null)}
                className="rounded-lg border border-white/15 p-2 text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl bg-black">
              {activeItem.mediaType === 'video' ? (
                <video
                  src={activeItem.fileUrl}
                  poster={activeItem.posterUrl ?? undefined}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="max-h-[70vh] w-full object-contain"
                />
              ) : (
                <img
                  src={activeItem.fileUrl}
                  alt={activeItem.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              )}
            </div>

            {activeItem.caption && (
              <p className="mt-4 text-sm text-slate-300">{activeItem.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
