import { Check, MessageSquareQuote } from 'lucide-react';
import { CATEGORY_LABELS, type ServiceItem } from '../types/studio';
import { formatCopPrice } from '../utils/format';

interface PricingSectionProps {
  services: ServiceItem[];
  onSelectService: (slug: string) => void;
}

export function PricingSection({ services, onSelectService }: PricingSectionProps) {
  const isFivePack = services.length === 5;

  return (
    <section
      id="tarifas"
      aria-label="Planes y tarifas referenciales"
      className="relative z-20 mx-auto max-w-7xl px-6 pb-8 pt-6 sm:pt-10"
    >
      <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
            Planes de Producción en Pesos Colombianos (COP)
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-[#F4EFE6] sm:text-3xl">
            Servicios y Tarifas Referenciales
          </h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-[#C6D0DF] sm:text-sm">
          Valores editables según ciudad, duración del rodaje y entregables requeridos.
        </p>
      </div>

      <div
        className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
          isFivePack ? 'lg:grid-cols-6' : 'lg:grid-cols-3'
        }`}
      >
        {services.map((service, idx) => {
          const showsNumeric = service.showPrice && service.priceCop !== null;
          const desktopSpan = isFivePack
            ? idx < 2
              ? 'lg:col-span-3'
              : 'lg:col-span-2'
            : '';

          return (
            <div
              key={service.id}
              className={`curatorial-card flex flex-col justify-between rounded-2xl p-6 ${desktopSpan}`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-bold text-[#F4EFE6]">{service.name}</h3>
                  <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#C6D0DF]">
                    {CATEGORY_LABELS[service.category]}
                  </span>
                </div>

                <div className="mt-5 border-y border-white/10 py-5">
                  {showsNumeric ? (
                    <div>
                      <span className="block text-xs font-medium text-[#9AA9BD]">
                        {service.priceLabel || 'Desde'}
                      </span>
                      <span className="font-display tabular-nums mt-1 block text-3xl font-bold text-[#E09F4B]">
                        {formatCopPrice(service.priceCop)}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <MessageSquareQuote className="h-6 w-6 shrink-0 text-[#E09F4B]" />
                      <div>
                        <span className="font-display block text-2xl font-bold text-[#F4EFE6]">
                          Cotizar Proyecto
                        </span>
                        <span className="text-xs text-[#9AA9BD]">
                          {service.priceLabel || 'Tarifa a la medida según requerimientos'}
                        </span>
                      </div>
                    </div>
                  )}
                  {service.durationHint && (
                    <p className="mt-2 text-xs text-[#9AA9BD]">{service.durationHint}</p>
                  )}
                </div>

                <ul className="mt-5 space-y-2.5 text-sm text-[#C6D0DF]">
                  {service.deliverables.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6FAED4]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#agendar"
                onClick={() => onSelectService(service.slug)}
                className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E09F4B]/50 bg-[#E09F4B]/12 px-4 py-3 text-sm font-semibold text-[#F4EFE6] transition hover:bg-[#E09F4B] hover:text-[#0B121B]"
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
