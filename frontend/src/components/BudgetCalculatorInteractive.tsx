import { useMemo, useState } from 'react';
import { Calculator, Check } from 'lucide-react';
import type { ServiceItem } from '../types/studio';
import {
  ADDON_OPTIONS,
  calculateEstimatedBudget,
  SCOPE_OPTIONS,
} from './booking/budgetMath';
import { BudgetEstimateCard } from './booking/BudgetEstimateCard';

interface BudgetCalculatorInteractiveProps {
  services: ServiceItem[];
  onApplyBudget: (payload: {
    primaryServiceSlug: string;
    budgetText: string;
    detailsSummary: string;
  }) => void;
}

export function BudgetCalculatorInteractive({
  services,
  onApplyBudget,
}: BudgetCalculatorInteractiveProps) {
  const [selectedIds, setSelectedIds] = useState<number[]>(() =>
    services[0] ? [services[0].id] : [],
  );
  const [scopeId, setScopeId] = useState<(typeof SCOPE_OPTIONS)[number]['id']>('agil');
  const [addonIds, setAddonIds] = useState<string[]>([]);

  const selectedServices = useMemo(
    () => services.filter((s) => selectedIds.includes(s.id)),
    [services, selectedIds],
  );

  const toggleService = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id],
    );
  };

  const toggleAddon = (id: string) => {
    setAddonIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const activeScope = SCOPE_OPTIONS.find((s) => s.id === scopeId) ?? SCOPE_OPTIONS[0];
  const pricing = useMemo(
    () => calculateEstimatedBudget(selectedServices, activeScope.factor, addonIds),
    [selectedServices, activeScope.factor, addonIds],
  );

  const countLabel =
    selectedServices.length === 1
      ? '1 servicio'
      : `${selectedServices.length} servicios`;

  const handleApply = () => {
    const primary = selectedServices[0] ?? services[0];
    if (!primary) return;
    const names = selectedServices.map((s) => s.name).join(' + ');
    const extras = ADDON_OPTIONS.filter((a) => addonIds.includes(a.id))
      .map((a) => a.label)
      .join(', ');
    const details = `Presupuesto estimado: ${names} | Duración: ${activeScope.label}${
      extras ? ` | Extras: ${extras}` : ''
    }${pricing.comboDiscount > 0 ? ' (-10% descuento combo)' : ''}.`;

    onApplyBudget({
      primaryServiceSlug: primary.slug,
      budgetText: pricing.formattedBudget,
      detailsSummary: details,
    });
  };

  if (services.length === 0) return null;

  return (
    <section
      aria-label="Configurador interactivo de presupuesto"
      className="relative z-20 mx-auto max-w-7xl px-6 pb-8 pt-4"
    >
      <div className="curatorial-card grid grid-cols-1 gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
              <Calculator className="h-4 w-4" />
              Arma tu Combo en Tiempo Real
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-[#F4EFE6] sm:text-3xl">
              Calcula tu producción a la medida
            </h2>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-medium text-[#C6D0DF]">
              1. Elige uno o varios servicios (2 o más activan -10% de descuento combo):
            </p>
            <div className="flex flex-wrap gap-2">
              {services.map((svc) => {
                const active = selectedIds.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleService(svc.id)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-[#E09F4B] bg-[#E09F4B] text-[#0B121B]'
                        : 'border-white/15 bg-[#0B121B]/80 text-[#C6D0DF] hover:border-[#E09F4B]/55'
                    }`}
                  >
                    <Check className={`h-3.5 w-3.5 ${active ? 'opacity-100' : 'opacity-35'}`} />
                    {svc.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-medium text-[#C6D0DF]">2. Duración de rodaje:</p>
              <div className="flex flex-wrap gap-2">
                {SCOPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScopeId(opt.id)}
                    className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition ${
                      scopeId === opt.id
                        ? 'border-[#F4EFE6] bg-[#F4EFE6] font-semibold text-[#0B121B]'
                        : 'border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:border-white/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[#C6D0DF]">3. Entregables extra:</p>
              <div className="flex flex-wrap gap-2">
                {ADDON_OPTIONS.map((addon) => {
                  const active = addonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`min-h-[44px] cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition ${
                        active
                          ? 'border-[#6FAED4] bg-[#6FAED4] font-semibold text-[#0B121B]'
                          : 'border-white/15 bg-white/[0.04] text-[#C6D0DF] hover:border-[#6FAED4]/55'
                      }`}
                    >
                      + {addon.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <BudgetEstimateCard
          countLabel={countLabel}
          scopeLabel={activeScope.label}
          finalTotal={pricing.finalTotal}
          pricedCount={pricing.pricedCount}
          comboDiscount={pricing.comboDiscount}
          hasCustomQuote={pricing.hasCustomQuote}
          onApply={handleApply}
        />
      </div>
    </section>
  );
}
