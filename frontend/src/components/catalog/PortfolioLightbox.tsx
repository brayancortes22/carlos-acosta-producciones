import { useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Film, Image as ImageIcon, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORY_LABELS, type PortfolioItem, type ServiceCategory } from '../../types/studio';
import { formatBytesCompact } from '../../utils/format';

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
  const savingsPercent =
    activeItem.originalBytes > activeItem.optimizedBytes && activeItem.originalBytes > 0
      ? Math.round((1 - activeItem.optimizedBytes / activeItem.originalBytes) * 100)
      : null;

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
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 hover:border-[#38BDF8] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Slot visual izquierdo */}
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

        {/* Ficha técnica derecha (estilo Redline Case Panel) */}
        <div className="flex flex-col justify-between gap-6 lg:col-span-4 lg:pt-4">
          <div>
            <span className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#38BDF8]">
              {activeItem.mediaType === 'video' ? (
                <Film className="h-3.5 w-3.5" />
              ) : (
                <ImageIcon className="h-3.5 w-3.5" />
              )}
              {CATEGORY_LABELS[activeItem.category]}
            </span>

            <h2 className="font-display mt-3 text-2xl font-bold leading-tight text-white">
              {activeItem.title}
            </h2>

            {activeItem.caption && (
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{activeItem.caption}</p>
            )}

            <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-xs">
              <div className="flex justify-between">
                <dt className="text-slate-400">Formato Web</dt>
                <dd className="font-tech text-slate-200">
                  {activeItem.mediaType === 'video' ? 'MP4 H.264 FastStart' : 'WebP Alta Nitidez'}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Relación / Aspecto</dt>
                <dd className="font-tech text-slate-200">{activeItem.aspectRatio}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Peso Optimizado</dt>
                <dd className="font-tech text-[#38BDF8]">
                  {formatBytesCompact(activeItem.optimizedBytes)}
                  {savingsPercent ? ` (-${savingsPercent}%)` : ''}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <Link
              to={`/agendar?service=${encodeURIComponent(serviceSlug)}`}
              onClick={() => onSelect(null)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#04060A] transition hover:bg-[#7DD3FC]"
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
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-white/15 py-2 text-xs text-slate-200 hover:border-[#38BDF8]"
                >
                  <ChevronLeft className="h-4 w-4" /> Anterior
                </button>
                <span className="font-tech px-2 text-xs text-slate-400">
                  {String(currentIdx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={() => onSelect(items[(currentIdx + 1) % items.length] ?? null)}
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-white/15 py-2 text-xs text-slate-200 hover:border-[#38BDF8]"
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
