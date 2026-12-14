import { useMemo, useRef, useState } from 'react';
import { Calculator, Check, Layers, Sparkles } from 'lucide-react';
import type { ServiceItem } from '../types/studio';
import { formatCopPrice } from '../utils/format';

interface BudgetCalculatorInteractiveProps {
  services: ServiceItem[];
  onApplyBudget: (payload: {
    primaryServiceSlug: string;
    budgetText: string;
    detailsSummary: string;
  }) => void;
}

const SCOPE_OPTIONS = [
  { id: 'agil', label: 'Sesión Ágil (2h)', factor: 1 },
  { id: 'media', label: 'Media Jornada (4h)', factor: 1.25 },
  { id: 'completa', label: 'Jornada Completa', factor: 1.65 },
] as const;

const ADDON_OPTIONS = [
  { id: 'reels', label: 'Paquete Reels Verticales 9:16', pct: 0.15 },
  { id: 'express', label: 'Entrega Exprés 24h', pct: 0.12 },
] as const;

export function BudgetCalculatorInteractive({
  services,
  onApplyBudget,
}: BudgetCalculatorInteractiveProps) {
  const [selectedIds, setSelectedIds] = useState<number[]>(() =>
    services[0] ? [services[0].id] : [],
  );
  const [scopeId, setScopeId] = useState<(typeof SCOPE_OPTIONS)[number]['id']>('agil');
  const [addonIds, setAddonIds] = useState<string[]>([]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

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

  const pricing = useMemo(() => {
    const priced = selectedServices.filter((s) => s.showPrice && s.priceCop !== null);
    const hasCustomQuote = selectedServices.some((s) => !s.showPrice || s.priceCop === null);
    const baseSum = priced.reduce((acc, s) => acc + (s.priceCop ?? 0), 0);

    const scopedSum = Math.round(baseSum * activeScope.factor);
    const comboDiscount = selectedServices.length >= 2 ? Math.round(scopedSum * 0.1) : 0;
    const afterDiscount = scopedSum - comboDiscount;

    const addonsPct = ADDON_OPTIONS.filter((a) => addonIds.includes(a.id)).reduce(
      (acc, a) => acc + a.pct,
      0,
    );
    const addonsTotal = Math.round(afterDiscount * addonsPct);
    const finalTotal = afterDiscount + addonsTotal;

    return { finalTotal, comboDiscount, hasCustomQuote, pricedCount: priced.length };
  }, [activeScope.factor, addonIds, selectedServices]);

  const formattedBudget =
    pricing.pricedCount === 0
      ? 'Cotización personalizada a medida'
      : pricing.hasCustomQuote
        ? `${formatCopPrice(pricing.finalTotal)} + módulo por cotizar`
        : `${formatCopPrice(pricing.finalTotal)} aprox.`;

  const handleApply = () => {
    const primary = selectedServices[0] ?? services[0];
    if (!primary) return;
    const names = selectedServices.map((s) => s.name).join(' + ');
    const extras = ADDON_OPTIONS.filter((a) => addonIds.includes(a.id))
      .map((a) => a.label)
      .join(', ');
    const details = `Presupuesto armado: ${names} | Alcance: ${activeScope.label}${
      extras ? ` | Extras: ${extras}` : ''
    }${pricing.comboDiscount > 0 ? ' (Incluye -10% Combo Multi-Servicio)' : ''}.`;

    onApplyBudget({
      primaryServiceSlug: primary.slug,
      budgetText: formattedBudget,
      detailsSummary: details,
    });
  };

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({ rx: Number((-ny * 8).toFixed(2)), ry: Number((nx * 8).toFixed(2)) });
  };

  if (services.length === 0) return null;

  return (
    <section
      aria-label="Configurador interactivo de presupuesto"
      className="relative z-20 mx-auto max-w-7xl px-6 pb-8 pt-4"
    >
      <div className="curatorial-card grid grid-cols-1 gap-8 rounded-3xl border border-[#38BDF8]/30 p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="font-tech inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#38BDF8]">
              <Calculator className="h-3.5 w-3.5" />
              Arma tu Combo en Tiempo Real
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
              Calcula tu producción a la medida
            </h2>
          </div>

          <div>
            <p className="mb-2.5 text-xs font-medium text-slate-300">
              1. Selecciona uno o varios servicios (2+ activan -10% combo):
            </p>
            <div className="flex flex-wrap gap-2">
              {services.map((svc) => {
                const active = selectedIds.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleService(svc.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? 'border-[#38BDF8] bg-[#38BDF8]/18 text-white shadow-[0_0_16px_rgba(56,189,248,0.2)]'
                        : 'border-white/15 bg-[#04060A]/75 text-slate-300 hover:border-[#38BDF8]/50'
                    }`}
                  >
                    <Check className={`h-3.5 w-3.5 ${active ? 'text-[#38BDF8]' : 'opacity-30'}`} />
                    {svc.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-xs font-medium text-slate-300">2. Duración de rodaje:</p>
              <div className="flex flex-wrap gap-2">
                {SCOPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScopeId(opt.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      scopeId === opt.id
                        ? 'border-white bg-white text-[#04060A]'
                        : 'border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/40'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-slate-300">3. Entregables extra:</p>
              <div className="flex flex-wrap gap-2">
                {ADDON_OPTIONS.map((addon) => {
                  const active = addonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        active
                          ? 'border-[#FBBF24] bg-[#FBBF24]/15 text-[#FBBF24]'
                          : 'border-white/15 bg-white/[0.03] text-slate-300 hover:border-[#FBBF24]/50'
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

        <div className="flex items-center lg:col-span-5" style={{ perspective: '1000px' }}>
          <div
            ref={cardRef}
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 0.18s ease-out',
            }}
            className="w-full rounded-2xl border border-[#38BDF8]/40 bg-gradient-to-br from-[#0D1E3B] via-[#091326] to-[#050A14] p-6 shadow-[0_24px_60px_rgba(3,9,24,0.75)]"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-tech inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-[#38BDF8]">
                <Layers className="h-3.5 w-3.5" />
                ESTIMADO INTERACTIVO
              </span>
              {pricing.comboDiscount > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-tech text-[10px] font-bold text-emerald-300">
                  <Sparkles className="h-3 w-3" /> -10% COMBO
                </span>
              )}
            </div>

            <div className="my-5">
              <p className="font-tech text-[11px] text-slate-400">
                {selectedServices.length} servicio(s) · {activeScope.label}
              </p>
              <p className="font-display mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                {pricing.pricedCount > 0 ? formatCopPrice(pricing.finalTotal) : 'A cotizar'}
              </p>
              {pricing.hasCustomQuote && (
                <p className="mt-1 text-xs text-[#FBBF24]">
                  + ajuste personalizado para servicios a la medida
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleApply}
              className="w-full cursor-pointer rounded-full bg-[#38BDF8] py-3.5 text-xs font-bold uppercase tracking-wider text-[#04060A] shadow-[0_8px_24px_rgba(56,189,248,0.35)] transition hover:bg-[#7DD3FC]"
            >
              Usar este presupuesto en mi cita ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
