import { Sparkles } from 'lucide-react';
import type { WorkflowHudMode } from './aboutCases';

interface LaptopScreenHudProps {
  mode: WorkflowHudMode;
  actionLabel?: string;
}

export function LaptopScreenHud({ mode, actionLabel }: LaptopScreenHudProps) {
  if (mode === 'capture') {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded bg-black/75 px-2 py-0.5 font-tech text-[9px] font-semibold tracking-wider text-white sm:text-[10px]">
            <span className="ca-hud-rec-dot h-2 w-2 rounded-full bg-rose-500" />
            REC · 4K 60FPS
          </span>
          <span className="rounded bg-black/70 px-2 py-0.5 font-tech text-[9px] text-[#38BDF8] sm:text-[10px]">
            UAV · f/2.8 · 1/120
          </span>
        </div>

        <div className="flex items-end justify-between">
          <div aria-hidden="true" className="h-3 w-3 border-b-2 border-l-2 border-[#38BDF8]/75" />
          <div className="flex h-3 items-end gap-0.5" aria-hidden="true">
            <span className="ca-hud-vu-1 w-1 rounded-t bg-[#38BDF8]" />
            <span className="ca-hud-vu-2 w-1 rounded-t bg-[#FBBF24]" />
            <span className="ca-hud-vu-3 w-1 rounded-t bg-[#38BDF8]" />
            <span className="ca-hud-vu-1 w-1 rounded-t bg-emerald-400" />
          </div>
          <div aria-hidden="true" className="h-3 w-3 border-b-2 border-r-2 border-[#38BDF8]/75" />
        </div>
      </div>
    );
  }

  if (mode === 'edit') {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-2.5 sm:p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded bg-black/75 px-2 py-0.5 font-tech text-[9px] text-[#FBBF24] sm:text-[10px]">
            LUT · MIDNIGHT GRADE
          </span>
          <span className="rounded bg-black/75 px-2 py-0.5 font-tech text-[9px] text-emerald-300 sm:text-[10px]">
            WEBP · FASTSTART
          </span>
        </div>

        <div className="relative h-2 overflow-hidden rounded-full bg-black/70 ring-1 ring-white/15">
          <div className="ca-hud-playhead absolute inset-y-0 w-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          <div className="h-full w-3/4 bg-gradient-to-r from-[#38BDF8]/40 via-[#FBBF24]/45 to-emerald-400/40" />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-2.5 sm:p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded bg-[#070D1A]/85 px-2 py-0.5 font-tech text-[9px] text-emerald-300 ring-1 ring-emerald-400/40 sm:text-[10px]">
          <Sparkles className="h-2.5 w-2.5" />
          PAQUETE CLIENTE LISTO
        </span>
      </div>

      {actionLabel && (
        <div className="flex justify-end">
          <span className="rounded-full bg-[#38BDF8] px-2.5 py-0.5 font-tech text-[9px] font-bold uppercase tracking-wider text-[#070D1A] shadow sm:text-[10px]">
            {actionLabel} →
          </span>
        </div>
      )}
    </div>
  );
}
