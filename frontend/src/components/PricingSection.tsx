import { Check, MessageSquareQuote } from 'lucide-react';
import type { ServiceItem } from '../types/studio';
import { formatCopPrice } from '../utils/format';

interface PricingSectionProps {
  services: ServiceItem[];
  onSelectService: (slug: string) => void;
}

export function PricingSection({ services, onSelectService }: PricingSectionProps) {
  return (
    <section
      id="tarifas"
      className="relative z-20 mx-auto max-w-7xl px-6 py-24 sm:py-28"
    >
      <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-tech text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
            Inversión Transparente y Editable
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Costos y Planes de Producción
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-300">
          Valores referenciales en pesos colombianos (COP) administrados directamente desde el
          estudio, con opción de cotización personalizada según locación y alcance.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const showsNumeric = service.showPrice && service.priceCop !== null;

          return (
            <div
              key={service.id}
              className="curatorial-card flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-white">{service.name}</h3>
                  <span className="font-tech rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] uppercase text-slate-300">
                    {service.category}
                  </span>
                </div>

                <div className="mt-5 border-y border-white/10 py-5">
                  {showsNumeric ? (
                    <div>
                      <span className="font-tech block text-xs uppercase tracking-wider text-slate-400">
                        {service.priceLabel || 'Desde'}
                      </span>
                      <span className="font-display mt-1 block text-3xl font-bold text-[#38BDF8]">
                        {formatCopPrice(service.priceCop)}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <MessageSquareQuote className="h-6 w-6 text-amber-300" />
                      <div>
                        <span className="font-display block text-2xl font-bold text-white">
                          Cotizar Proyecto
                        </span>
                        <span className="text-xs text-slate-400">
                          {service.priceLabel || 'Tarifa a la medida según requerimientos'}
                        </span>
                      </div>
                    </div>
                  )}
                  {service.durationHint && (
                    <p className="mt-2 text-xs text-slate-400">{service.durationHint}</p>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  {service.deliverables.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#agendar"
                onClick={() => onSelectService(service.slug)}
                className="mt-7 inline-flex w-full items-center justify-center rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#38BDF8] hover:text-[#04060A]"
              >
                {showsNumeric ? 'Reservar este servicio' : 'Solicitar cotización'}
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
