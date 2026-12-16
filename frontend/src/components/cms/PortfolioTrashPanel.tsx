import { useState } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import { purgePortfolioItem, restorePortfolioItem } from '../../api/client';
import type { PortfolioItem } from '../../types/studio';

interface PortfolioTrashPanelProps {
  trashedItems: PortfolioItem[];
  onRefresh: () => Promise<void>;
}

export function PortfolioTrashPanel({
  trashedItems,
  onRefresh,
}: PortfolioTrashPanelProps) {
  const [confirmPurgeId, setConfirmPurgeId] = useState<number | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  if (trashedItems.length === 0) {
    return null;
  }

  const handleRestore = async (id: number) => {
    setBusyId(id);
    try {
      await restorePortfolioItem(id);
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  const handlePurge = async (id: number) => {
    setBusyId(id);
    try {
      await purgePortfolioItem(id);
      setConfirmPurgeId(null);
      await onRefresh();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section className="curatorial-card rounded-3xl border border-amber-500/25 p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-bold text-[#F4EFE6]">
            Papelera de recuperación ({trashedItems.length})
          </h3>
          <p className="text-xs text-[#9AA9BD]">
            Las piezas eliminadas se conservan 14 días antes de borrarse definitivamente del disco.
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {trashedItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B121B]/80 px-4 py-3"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-[#F4EFE6]">{item.title}</p>
              <p className="text-xs text-[#9AA9BD]">
                Enviado a papelera: {item.deletedAt?.slice(0, 10) || 'reciente'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={busyId === item.id}
                onClick={() => handleRestore(item.id)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Restaurar
              </button>

              {confirmPurgeId === item.id ? (
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => handlePurge(item.id)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-bold text-white"
                >
                  Confirmar borrado definitivo
                </button>
              ) : (
                <button
                  type="button"
                  disabled={busyId === item.id}
                  onClick={() => setConfirmPurgeId(item.id)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-rose-500/35 px-4 py-2 text-xs text-rose-300 hover:bg-rose-950/40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Eliminar ya
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
