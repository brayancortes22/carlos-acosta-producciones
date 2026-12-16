import { Camera, Check, Clapperboard, Compass, Megaphone, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PortfolioItem, ServiceCategory, ServiceItem } from '../types/studio';
import { formatCopPrice } from '../utils/format';
import { DroneStationStage } from './home/DroneStationStage';

interface DroneServicesGuideProps {
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  activeStep: number;
  onFocusStep: (index: number) => void;
}

const CATEGORY_ICON: Record<ServiceCategory, typeof Camera> = {
  drone: Compass,
  fotografia: Camera,
  video: Clapperboard,
  eventos: Sparkles,
  marketing: Megaphone,
};

const SHORT_TAB_LABEL: Record<ServiceCategory, string> = {
  drone: 'Drones 4K',
  fotografia: 'Fotografía',
  video: 'Video Comercial',
  eventos: 'Eventos',
  marketing: 'Marketing',
};

export function DroneServicesGuide({
  services,
  portfolio,
  activeStep,
  onFocusStep,
}: DroneServicesGuideProps) {
  if (services.length === 0) return null;

  const safeIdx = Math.min(Math.max(activeStep, 0), services.length - 1);
  const service = services[safeIdx] ?? services[0];
  const Icon = CATEGORY_ICON[service.category] ?? Clapperboard;
  const formattedPrice =
    service.showPrice && service.priceCop !== null
      ? `${service.priceLabel} ${formatCopPrice(service.priceCop)}`
      : service.priceLabel || 'Cotizar según proyecto';

  return (
    <section
      id="servicios-dron"
      className="relative z-20 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mb-8 flex flex-col gap-4 border-b border-[#F4EFE6]/12 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4EFE6] sm:text-4xl">
            Qué hacemos en C.A Producciones
          </h2>
          <p className="mt-2 max-w-2xl text-base text-[#D4CDC2]">
            Elige cualquier especialidad para ver entregas reales, alcance incluido y valor base en
            pesos colombianos.
          </p>
        </div>

        <p className="tabular-nums text-sm font-semibold text-[#E09F4B]">
          Especialidad {safeIdx + 1} de {services.length}
        </p>
      </div>

      {/* Barra horizontal de salto directo en 1 fila (objetivos táctiles >= 44px) */}
      <div
        role="tablist"
        aria-label="Áreas de producción del estudio"
        className="mb-8 flex flex-wrap gap-2"
      >
        {services.map((svc, idx) => {
          const active = idx === safeIdx;
          return (
            <button
              key={svc.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onFocusStep(idx)}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium transition ${
                active
                  ? 'bg-[#E09F4B] font-semibold text-[#0B121B]'
                  : 'border border-[#F4EFE6]/16 bg-[#131C28] text-[#D4CDC2] hover:border-[#6FAED4]/60 hover:text-white'
              }`}
            >
              <span className="tabular-nums text-xs opacity-80">0{idx + 1}</span>
              <span>{SHORT_TAB_LABEL[svc.category] || svc.name}</span>
            </button>
          );
        })}
      </div>

      {/* Escenario único asimétrico: muestra real + ficha comercial clara */}
      <div
        id={`flight-station-${safeIdx}`}
        className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#F4EFE6]/12 bg-[#131C28] p-5 sm:p-8 lg:grid-cols-12"
      >
        <div className="space-y-5 lg:col-span-5">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E09F4B]/35 bg-[#E09F4B]/12 text-[#E09F4B]">
            <Icon className="h-5 w-5" />
          </div>

          <h3 className="font-display text-2xl font-bold text-[#F4EFE6] sm:text-3xl">
            {service.name}
          </h3>

          <p className="text-base leading-relaxed text-[#D4CDC2]">{service.description}</p>

          {service.deliverables.length > 0 && (
            <ul className="space-y-2 border-t border-[#F4EFE6]/10 pt-4 text-sm text-[#E4DFD5]">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#8EA382]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F4EFE6]/10 pt-5">
            <div>
              <span className="block text-xs text-[#9E978B]">Referencia</span>
              <span className="tabular-nums text-lg font-bold text-[#E09F4B]">
                {formattedPrice}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/agendar?service=${encodeURIComponent(service.slug)}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#E09F4B] px-5 text-sm font-semibold text-[#0B121B] transition hover:bg-[#EFC27F]"
              >
                Agendar este servicio
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DroneStationStage
            key={service.category}
            category={service.category}
            portfolioItems={portfolio}
          />
        </div>
      </div>
    </section>
  );
}
