import { useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Film, Image as ImageIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_LABELS, type PortfolioItem, type ServiceCategory } from '../../types/studio';

interface PortfolioLightboxProps {
  items: PortfolioItem[];
  activeItem: PortfolioItem | null;
  onSelect: (item: PortfolioItem | null) => void;
}

const CATEGORY_TO_SERVICE_SLUG: Record<ServiceCategory, string> = {
  drone: 'filmacion-drones',
  fotografia: 'fotografia-profesional',
  video: 'filmaciones-comerciales',
  eventos: 'cobertura-eventos',
  marketing: 'marketing-digital',
};

export function PortfolioLightbox({
  items,
  activeItem,
  onSelect,
}: PortfolioLightboxProps) {
  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onSelect(null);
        return;
      }
      if (items.length <= 1) return;
      const idx = items.findIndex((i) => i.id === activeItem.id);
      if (idx === -1) return;

      if (event.key === 'ArrowRight') {
        onSelect(items[(idx + 1) % items.length] ?? null);
      } else if (event.key === 'ArrowLeft') {
        onSelect(items[(idx - 1 + items.length) % items.length] ?? null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, items, onSelect]);

  if (!activeItem) return null;

  const currentIdx = items.findIndex((i) => i.id === activeItem.id);
  const serviceSlug = CATEGORY_TO_SERVICE_SLUG[activeItem.category] ?? 'filmacion-drones';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeItem.title}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
      onClick={() => onSelect(null)}
    >
      <div
        className="specular-glass relative grid w-full max-w-5xl grid-cols-1 gap-6 overflow-hidden rounded-3xl p-5 sm:p-7 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Cerrar vista previa"
          onClick={() => onSelect(null)}
          className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F4EFE6] transition hover:border-[#E09F4B]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-hidden rounded-2xl bg-black lg:col-span-8">
          {activeItem.mediaType === 'video' ? (
            <video
              src={activeItem.fileUrl}
              poster={activeItem.posterUrl ?? undefined}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="max-h-[68vh] w-full object-contain"
            />
          ) : (
            <img
              src={activeItem.fileUrl}
              alt={activeItem.title}
              className="max-h-[68vh] w-full object-contain"
            />
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:pt-4">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#6FAED4]">
              {activeItem.mediaType === 'video' ? (
                <Film className="h-4 w-4" />
              ) : (
                <ImageIcon className="h-4 w-4" />
              )}
              {CATEGORY_LABELS[activeItem.category]}
            </span>

            <h2 className="font-display mt-3 text-2xl font-bold leading-tight text-[#F4EFE6]">
              {activeItem.title}
            </h2>

            {activeItem.caption && (
              <p className="mt-3 text-sm leading-relaxed text-[#C6D0DF]">{activeItem.caption}</p>
            )}

            <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-[#9AA9BD]">Formato</dt>
                <dd className="font-medium text-[#F4EFE6]">
                  {activeItem.mediaType === 'video' ? 'Video 4K' : 'Fotografía de estudio'}
                </dd>
              </div>
              {activeItem.clientName && (
                <div className="flex justify-between gap-3">
                  <dt className="text-[#9AA9BD]">Proyecto</dt>
                  <dd className="text-right font-medium text-[#F4EFE6]">{activeItem.clientName}</dd>
                </div>
              )}
              {activeItem.packageBundle && (
                <div className="flex justify-between gap-3">
                  <dt className="text-[#9AA9BD]">Paquete</dt>
                  <dd className="text-right font-medium text-[#E09F4B]">
                    {activeItem.packageBundle}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <dt className="text-[#9AA9BD]">Proporción</dt>
                <dd className="tabular-nums font-medium text-[#F4EFE6]">{activeItem.aspectRatio}</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <Link
              to={`/agendar?service=${encodeURIComponent(serviceSlug)}`}
              onClick={() => onSelect(null)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#E09F4B] px-5 py-3 text-xs font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
            >
              <Calendar className="h-4 w-4" />
              Agendar una producción similar
            </Link>

            {items.length > 1 && currentIdx >= 0 && (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onSelect(items[(currentIdx - 1 + items.length) % items.length] ?? null)
                  }
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-full border border-white/15 px-3 py-2 text-xs text-[#C6D0DF] hover:border-[#E09F4B] hover:text-[#F4EFE6]"
                >
                  <ChevronLeft className="h-4 w-4" /> Anterior
                </button>
                <span className="tabular-nums px-2 text-xs text-[#9AA9BD]">
                  {String(currentIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onSelect(items[(currentIdx + 1) % items.length] ?? null)}
                  className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1 rounded-full border border-white/15 px-3 py-2 text-xs text-[#C6D0DF] hover:border-[#E09F4B] hover:text-[#F4EFE6]"
                >
                  Siguiente <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
