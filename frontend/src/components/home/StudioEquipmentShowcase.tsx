import { memo } from 'react';
import { Aperture, ArrowRight, Film, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PortfolioItem } from '../../types/studio';
import { assetUrl } from '../../utils/assetUrl';

interface StudioEquipmentShowcaseProps {
  featuredItems: PortfolioItem[];
}

const GEAR_ITEMS = [
  {
    name: 'Rig Cinema 4K & Audio',
    role: 'Rodaje Comercial & Entrevistas',
    image: assetUrl('/assets/props/camera-rig.webp'),
    icon: Film,
  },
  {
    name: 'Óptica Telefoto & Prime f/1.4',
    role: 'Retrato & Fotografía de Producto',
    image: assetUrl('/assets/props/cinema-lens.webp'),
    icon: Aperture,
  },
  {
    name: 'Claqueta & Etalonaje RAW',
    role: 'Dirección, Guion & Postproducción',
    image: assetUrl('/assets/props/clapperboard.webp'),
    icon: Layers,
  },
  {
    name: 'Iluminación LED RGB Portátil',
    role: 'Luz Controlada en Estudio y Locación',
    image: assetUrl('/assets/props/studio-led.webp'),
    icon: Sparkles,
  },
];

export const StudioEquipmentShowcase = memo(function StudioEquipmentShowcase({
  featuredItems,
}: StudioEquipmentShowcaseProps) {
  return (
    <section className="relative z-20 mx-auto max-w-7xl px-6 pb-16 pt-4">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-tech text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            Equipamiento &amp; Producción Real
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white sm:text-4xl">
            Arsenal Técnico en Estudio y Locación
          </h2>
        </div>
        <Link
          to="/catalogo"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38BDF8] hover:text-white"
        >
          Ver catálogo completo ({featuredItems.length}) <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GEAR_ITEMS.map((gear) => {
          const Icon = gear.icon;
          return (
            <article
              key={gear.name}
              className="curatorial-card flex flex-col items-center rounded-2xl p-5 text-center"
            >
              <div className="relative mb-4 flex h-40 w-full items-center justify-center rounded-xl bg-gradient-to-b from-sky-500/10 to-transparent p-3">
                <img
                  src={gear.image}
                  alt={gear.name}
                  width={320}
                  height={240}
                  decoding="async"
                  className="max-h-36 w-auto object-contain"
                />
              </div>
              <span className="font-tech inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#38BDF8]">
                <Icon className="h-3.5 w-3.5" />
                {gear.role}
              </span>
              <h3 className="font-display mt-1.5 text-base font-bold text-white">{gear.name}</h3>
            </article>
          );
        })}
      </div>
    </section>
  );
});
