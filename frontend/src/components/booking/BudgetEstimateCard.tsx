import { useRef, useState } from 'react';
import { Layers, Sparkles } from 'lucide-react';
import { formatCopPrice } from '../../utils/format';

interface BudgetEstimateCardProps {
  countLabel: string;
  scopeLabel: string;
  finalTotal: number;
  pricedCount: number;
  comboDiscount: number;
  hasCustomQuote: boolean;
  onApply: () => void;
}

export function BudgetEstimateCard({
  countLabel,
  scopeLabel,
  finalTotal,
  pricedCount,
  comboDiscount,
  hasCustomQuote,
  onApply,
}: BudgetEstimateCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    setTilt({ rx: Number((-ny * 6).toFixed(2)), ry: Number((nx * 6).toFixed(2)) });
  };

  return (
    <div className="flex items-center lg:col-span-5" style={{ perspective: '1000px' }}>
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.18s ease-out',
        }}
        className="w-full rounded-2xl border border-[#E09F4B]/35 bg-gradient-to-br from-[#131C28] via-[#0E1622] to-[#0B121B] p-6 shadow-[0_24px_60px_rgba(4,7,14,0.7)]"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6FAED4]">
            <Layers className="h-4 w-4" />
            Estimado en tiempo real
          </span>
          {comboDiscount > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
              <Sparkles className="h-3 w-3" /> -10% combo
            </span>
          )}
        </div>

        <div className="my-5">
          <p className="text-xs font-medium text-[#9AA9BD]">
            {countLabel} · {scopeLabel}
          </p>
          <p className="font-display tabular-nums mt-1 text-3xl font-extrabold text-[#F4EFE6]">
            {pricedCount > 0 ? formatCopPrice(finalTotal) : 'A cotizar'}
          </p>
          {hasCustomQuote && (
            <p className="mt-1.5 text-xs text-[#E09F4B]">
              Incluye módulos con cotización según locación y requerimientos
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onApply}
          className="min-h-[44px] w-full cursor-pointer rounded-full bg-[#E09F4B] px-5 py-3 text-sm font-bold text-[#0B121B] transition hover:bg-[#EFC27F]"
        >
          Usar este estimado en mi reserva ↓
        </button>
      </div>
    </div>
  );
}
