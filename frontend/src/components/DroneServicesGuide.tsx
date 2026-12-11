import { Camera, Clapperboard, Compass, Megaphone, Radio, Sparkles } from 'lucide-react';
import { formatCopPrice } from '../utils/format';
import type { ServiceCategory, ServiceItem } from '../types/studio';

interface DroneServicesGuideProps {
  services: ServiceItem[];
  onSelectService: (slug: string) => void;
}

const CATEGORY_ICON: Record<ServiceCategory, typeof Camera> = {
  drone: Compass,
  fotografia: Camera,
  video: Clapperboard,
  eventos: Sparkles,
  marketing: Megaphone,
};

export function DroneServicesGuide({ services, onSelectService }: DroneServicesGuideProps) {
  return (
    <section
      id="servicios-dron"
      className="relative z-20 mx-auto max-w-7xl px-6 py-24 sm:py-32"
    >
      <div className="mb-14 max-w-2xl">
        <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
          <Radio className="h-3.5 w-3.5" />
          Guía de Vuelo · 5 Disciplinas del Estudio
        </p>
        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          De la óptica de estudio al vuelo cinematográfico
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          Cada especialidad combina dirección creativa en tierra, tomas aéreas estabilizadas y
          entrega optimizada para campañas reales.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = CATEGORY_ICON[service.category] ?? Clapperboard;
          const formattedPrice =
            service.showPrice && service.priceCop !== null
              ? `${service.priceLabel} ${formatCopPrice(service.priceCop)}`
              : service.priceLabel || 'Cotizar según proyecto';

          return (
            <article
              key={service.id}
              className="curatorial-card card-glow-mesh flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-tech text-xs text-slate-400">
                    0{index + 1} · {service.category.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white">{service.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{service.summary}</p>

                {service.deliverables.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-tech text-xs font-medium text-amber-300">
                  {formattedPrice}
                </span>
                <a
                  href="#agendar"
                  onClick={() => onSelectService(service.slug)}
                  className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] transition hover:text-white"
                >
                  Solicitar →
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
