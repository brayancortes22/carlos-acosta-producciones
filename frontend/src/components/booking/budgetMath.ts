import type { ServiceItem } from '../../types/studio';
import { formatCopPrice } from '../../utils/format';

export const SCOPE_OPTIONS = [
  { id: 'agil', label: 'Sesión Ágil (2h)', factor: 1 },
  { id: 'media', label: 'Media Jornada (4h)', factor: 1.25 },
  { id: 'completa', label: 'Jornada Completa', factor: 1.65 },
] as const;

export const ADDON_OPTIONS = [
  { id: 'reels', label: 'Paquete Reels Verticales', pct: 0.15 },
  { id: 'express', label: 'Entrega Exprés 24h', pct: 0.12 },
] as const;

export function calculateEstimatedBudget(
  selectedServices: ServiceItem[],
  scopeFactor: number,
  addonIds: string[],
) {
  const priced = selectedServices.filter((s) => s.showPrice && s.priceCop !== null);
  const hasCustomQuote = selectedServices.some((s) => !s.showPrice || s.priceCop === null);
  const baseSum = priced.reduce((acc, s) => acc + (s.priceCop ?? 0), 0);

  const scopedSum = Math.round(baseSum * scopeFactor);
  const comboDiscount = selectedServices.length >= 2 ? Math.round(scopedSum * 0.1) : 0;
  const afterDiscount = scopedSum - comboDiscount;

  const addonsPct = ADDON_OPTIONS.filter((a) => addonIds.includes(a.id)).reduce(
    (acc, a) => acc + a.pct,
    0,
  );
  const addonsTotal = Math.round(afterDiscount * addonsPct);
  const finalTotal = afterDiscount + addonsTotal;

  const formattedBudget =
    priced.length === 0
      ? 'Cotización personalizada a medida'
      : hasCustomQuote
        ? `${formatCopPrice(finalTotal)} + módulo por cotizar`
        : `${formatCopPrice(finalTotal)} aprox.`;

  return {
    finalTotal,
    comboDiscount,
    hasCustomQuote,
    pricedCount: priced.length,
    formattedBudget,
  };
}
