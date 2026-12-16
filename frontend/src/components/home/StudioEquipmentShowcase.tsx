import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PortfolioItem } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';

interface StudioEquipmentShowcaseProps {
  featuredItems: PortfolioItem[];
}

const REAL_CRAFT_FRAMES = [
  {
    title: 'Captura en campo y altura',
    caption: 'Rodaje en locación con drones estabilizados y óptica cinematográfica en tierra.',
    image: '/assets/carlos-fase-1-rodaje-thumb.webp',
  },
  {
    title: 'Edición y corrección de color',
    caption: 'Montaje cuadro a cuadro y colorimetría calibrada para cine comercial y redes.',
    image: '/assets/carlos-fase-2-edicion-thumb.webp',
  },
  {
    title: 'Entrega lista en álbum privado',
    caption: 'Fotografías y videos ligeros optimizados para que tus clientes publiquen el mismo día.',
    image: '/assets/carlos-fase-3-catalogo-thumb.webp',
  },
];

export const StudioEquipmentShowcase = memo(function StudioEquipmentShowcase({
  featuredItems,
}: StudioEquipmentShowcaseProps) {
  return (
    <section className="relative z-20 mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F4EFE6] sm:text-3xl">
            Detrás de cada producción entregada
          </h2>
          <p className="mt-1.5 text-base text-[#D4CDC2]">
            Proceso completo desde la grabación en estudio o locación hasta la entrega final.
          </p>
        </div>

        <Link
          to="/quienes-somos"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#6FAED4] hover:text-[#E09F4B]"
        >
          Conocer cómo trabajamos ({featuredItems.length} producciones en portafolio)
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {REAL_CRAFT_FRAMES.map((frame, index) => (
          <figure
            key={frame.title}
            className="overflow-hidden rounded-2xl border border-[#F4EFE6]/10 bg-[#131C28]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B121B]">
              <img
                src={assetUrl(frame.image)}
                alt={frame.title}
                width={560}
                height={350}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <figcaption className="p-5">
              <span className="tabular-nums text-xs font-semibold text-[#E09F4B]">
                0{index + 1} · Flujo de estudio
              </span>
              <h3 className="font-display mt-1 text-lg font-bold text-[#F4EFE6]">{frame.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D4CDC2]">{frame.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
});
