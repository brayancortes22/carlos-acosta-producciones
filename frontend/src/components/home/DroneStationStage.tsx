import { useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PortfolioItem, ServiceCategory } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';

interface DroneStationStageProps {
  category: ServiceCategory;
  portfolioItems: PortfolioItem[];
}

const FALLBACK_STAGE: Record<
  ServiceCategory,
  { poster: string; video?: string; label: string }
> = {
  drone: {
    poster: '/assets/carlos-fase-1-rodaje-thumb.webp',
    video: '/assets/samples/reel-drone-finca.mp4',
    label: 'Hacienda El Mirador · Grabación aérea 4K',
  },
  fotografia: {
    poster: '/assets/samples/cafe-origen-foto.webp',
    label: 'Origen Café Especial · Fotografía de producto',
  },
  video: {
    poster: '/assets/samples/cafe-origen-foto.webp',
    video: '/assets/samples/reel-comercial-cafe.mp4',
    label: 'Spot Comercial 4K · Producción en estudio',
  },
  eventos: {
    poster: '/assets/samples/boda-andina-evento.webp',
    video: '/assets/samples/reel-boda-andina.mp4',
    label: 'Cobertura de eventos · Tierra y aire sincronizados',
  },
  marketing: {
    poster: '/assets/carlos-fase-3-catalogo-thumb.webp',
    label: 'Contenido y pauta listos para publicar',
  },
};

export function DroneStationStage({ category, portfolioItems }: DroneStationStageProps) {
  const [playingVideo, setPlayingVideo] = useState(false);
  const matchingItem = portfolioItems.find((it) => it.category === category);
  const fallback = FALLBACK_STAGE[category] ?? FALLBACK_STAGE.drone;

  const isVideo = matchingItem ? matchingItem.mediaType === 'video' : Boolean(fallback.video);
  const mediaPoster = matchingItem
    ? matchingItem.mediaType === 'video'
      ? matchingItem.posterUrl || assetUrl(fallback.poster)
      : matchingItem.fileUrl
    : assetUrl(fallback.poster);
  const mediaVideoUrl =
    matchingItem?.mediaType === 'video'
      ? matchingItem.fileUrl
      : fallback.video
        ? assetUrl(fallback.video)
        : null;
  const captionLabel = matchingItem
    ? `${matchingItem.clientName || matchingItem.title}`
    : fallback.label;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#F4EFE6]/12 bg-[#0E1621]">
      <div className="relative aspect-[16/10] w-full bg-black">
        {isVideo && mediaVideoUrl && playingVideo ? (
          <video
            key={mediaVideoUrl}
            src={mediaVideoUrl}
            poster={mediaPoster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          <img
            src={mediaPoster}
            alt={captionLabel}
            width={560}
            height={350}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B121B]/95 to-transparent" />

        {isVideo && mediaVideoUrl && !playingVideo && (
          <button
            type="button"
            onClick={() => setPlayingVideo(true)}
            aria-label={`Reproducir muestra de ${captionLabel}`}
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#E09F4B] text-[#0B121B] shadow-xl transition hover:scale-105 hover:bg-[#EFC27F]"
          >
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-[#D4CDC2] sm:px-5">
        <span className="truncate font-medium text-[#F4EFE6]">{captionLabel}</span>
        <Link
          to={`/catalogo?cat=${encodeURIComponent(category)}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#E09F4B] hover:text-[#EFC27F]"
        >
          Ver trabajos similares
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
