import { Camera, Clapperboard, Compass, Megaphone, Navigation, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceCategory, ServiceItem } from '../types/studio';
import { formatCopPrice } from '../utils/format';

interface DroneServicesGuideProps {
  services: ServiceItem[];
  activeStep: number;
  onFocusStep: (index: number | null) => void;
}

const CATEGORY_ICON: Record<ServiceCategory, typeof Camera> = {
  drone: Compass,
  fotografia: Camera,
  video: Clapperboard,
  eventos: Sparkles,
  marketing: Megaphone,
};

export function DroneServicesGuide({
  services,
  activeStep,
  onFocusStep,
}: DroneServicesGuideProps) {
  const currentService = services[activeStep] ?? services[0];

  return (
    <section
      id="servicios-dron"
      className="relative z-20 mx-auto max-w-7xl px-6 py-20 sm:py-28"
    >
      {/* Cabecera fija de telemetría del dron en vuelo */}
      <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            <Navigation className="h-3.5 w-3.5" />
            Vuelo Guiado · Qué Hace C.A Producciones
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            El dron te guía por cada área del estudio
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            Desliza o elige una estación para volar con nuestro equipo por las 5 líneas reales de
            producción audiovisual.
          </p>
        </div>

        {/* Selector rápido de ruta de vuelo */}
        <div
          className="specular-glass flex flex-wrap items-center gap-2 rounded-2xl p-2"
          onMouseLeave={() => onFocusStep(null)}
        >
          {services.map((svc, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => {
                  onFocusStep(idx);
                  document
                    .getElementById(`flight-station-${idx}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className={`font-tech rounded-xl px-3 py-1.5 text-[11px] uppercase tracking-wider transition ${
                  active
                    ? 'bg-[#38BDF8] font-bold text-[#04060A]'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                0{idx + 1} · {svc.category}
              </button>
            );
          })}
        </div>
      </div>

      {currentService && (
        <div className="font-tech mb-10 flex items-center gap-3 text-xs text-[#38BDF8]">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#38BDF8]" />
          <span>
            ESTACIÓN ACTIVA 0{activeStep + 1} / 0{services.length}:{' '}
            <strong className="text-white">{currentService.name}</strong>
          </span>
        </div>
      )}

      {/* Ruta alternada izquierda / derecha dejando el lado opuesto libre para que vuele el Dron 3D */}
      <div className="space-y-12 sm:space-y-16">
        {services.map((service, index) => {
          const Icon = CATEGORY_ICON[service.category] ?? Clapperboard;
          const isRightAligned = index % 2 === 1;
          const active = index === activeStep;
          const formattedPrice =
            service.showPrice && service.priceCop !== null
              ? `${service.priceLabel} ${formatCopPrice(service.priceCop)}`
              : service.priceLabel || 'Cotizar según proyecto';

          return (
            <div
              key={service.id}
              id={`flight-station-${index}`}
              onMouseEnter={() => onFocusStep(index)}
              onMouseLeave={() => onFocusStep(null)}
              className={`flex ${isRightAligned ? 'justify-end' : 'justify-start'}`}
            >
              <article
                className={`curatorial-card card-glow-mesh w-full max-w-xl rounded-3xl p-6 sm:p-8 ${
                  active ? 'border-[#38BDF8]/65 shadow-[0_0_45px_rgba(56,189,248,0.18)]' : ''
                }`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#38BDF8]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-tech rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase text-slate-300">
                    Estación 0{index + 1} · {service.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white">{service.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {service.description}
                </p>

                {service.deliverables.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="font-tech text-xs font-medium text-amber-300">
                    {formattedPrice}
                  </span>
                  <div className="flex items-center gap-4">
                    <Link
                      to={`/catalogo?cat=${encodeURIComponent(service.category)}`}
                      className="text-xs font-medium text-slate-300 transition hover:text-white"
                    >
                      Ver catálogo
                    </Link>
                    <Link
                      to={`/agendar?service=${encodeURIComponent(service.slug)}`}
                      className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] transition hover:text-white"
                    >
                      Agendar →
                    </Link>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
