import { ChevronDown } from 'lucide-react';

interface BookingOptionalFieldsProps {
  locationCity: string;
  clientEmail: string;
  companyName: string;
  budgetRange: string;
  notes: string;
  onLocationCity: (val: string) => void;
  onClientEmail: (val: string) => void;
  onCompanyName: (val: string) => void;
  onBudgetRange: (val: string) => void;
  onNotes: (val: string) => void;
}

export function BookingOptionalFields({
  locationCity,
  clientEmail,
  companyName,
  budgetRange,
  notes,
  onLocationCity,
  onClientEmail,
  onCompanyName,
  onBudgetRange,
  onNotes,
}: BookingOptionalFieldsProps) {
  return (
    <details
      open={Boolean(budgetRange || notes || clientEmail)}
      className="rounded-2xl border border-white/10 bg-[#0B121B]/55 p-4"
    >
      <summary className="flex min-h-[44px] cursor-pointer items-center justify-between text-xs font-semibold text-[#C6D0DF]">
        <span>Agregar ciudad, correo, empresa o notas (opcional)</span>
        <ChevronDown className="h-4 w-4 text-[#6FAED4]" />
      </summary>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-xs">
          <span className="mb-1 block text-[#C6D0DF]">Ciudad / Locación</span>
          <input
            id="locationCity"
            name="locationCity"
            value={locationCity}
            onChange={(e) => onLocationCity(e.target.value)}
            placeholder="Ej. Bogotá, Medellín, Villa de Leyva"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>
        <label className="block text-xs">
          <span className="mb-1 block text-[#C6D0DF]">Correo electrónico</span>
          <input
            id="clientEmail"
            name="clientEmail"
            type="email"
            value={clientEmail}
            onChange={(e) => onClientEmail(e.target.value)}
            placeholder="nombre@empresa.com"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>
        <label className="block text-xs">
          <span className="mb-1 block text-[#C6D0DF]">Empresa / Marca</span>
          <input
            id="companyName"
            name="companyName"
            value={companyName}
            onChange={(e) => onCompanyName(e.target.value)}
            placeholder="Nombre de tu marca o proyecto"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>
        <label className="block text-xs">
          <span className="mb-1 block text-[#C6D0DF]">Presupuesto estimado</span>
          <input
            id="budgetRange"
            name="budgetRange"
            value={budgetRange}
            onChange={(e) => onBudgetRange(e.target.value)}
            placeholder="Ej. $650.000 COP"
            className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>
        <label className="block text-xs sm:col-span-2">
          <span className="mb-1 block text-[#C6D0DF]">Detalles adicionales</span>
          <textarea
            id="bookingNotes"
            name="notes"
            rows={3}
            value={notes}
            onChange={(e) => onNotes(e.target.value)}
            placeholder="Tipo de locación, si requieres tomas interiores o entrega rápida…"
            className="w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-3.5 py-2.5 text-sm text-[#F4EFE6]"
          />
        </label>
      </div>
    </details>
  );
}
