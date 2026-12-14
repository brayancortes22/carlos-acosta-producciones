import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { ServiceItem } from '../../types/studio';
import { CreateServiceForm } from './CreateServiceForm';
import { ServiceAdminRow } from './ServiceAdminRow';

interface ServicePricingManagerProps {
  services: ServiceItem[];
  onRefresh: () => Promise<void>;
}

export function ServicePricingManager({ services, onRefresh }: ServicePricingManagerProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          Edita nombres, precios y paquetes en vivo. Los cambios actualizan de inmediato el inicio y la calculadora.
        </p>
        <button
          type="button"
          onClick={() => setShowCreate((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#04060A] hover:bg-sky-300"
        >
          <Plus className="h-3.5 w-3.5" />
          Nuevo servicio
        </button>
      </div>

      {showCreate && (
        <CreateServiceForm onCreated={onRefresh} onClose={() => setShowCreate(false)} />
      )}

      {savedBanner && (
        <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/30 px-4 py-3 text-xs text-emerald-200">
          {savedBanner}
        </p>
      )}

      {services.map((svc) => (
        <ServiceAdminRow
          key={svc.id}
          svc={svc}
          onRefresh={onRefresh}
          onBanner={setSavedBanner}
        />
      ))}
    </div>
  );
}
