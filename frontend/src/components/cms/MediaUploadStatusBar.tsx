import { Loader2, RefreshCw } from 'lucide-react';

interface MediaUploadStatusBarProps {
  progress: number | null;
  uploadPhase: 'upload' | 'processing' | null;
  statusMessage: string | null;
  errorMessage: string | null;
  published: boolean;
  onRetry: () => void;
}

export function MediaUploadStatusBar({
  progress,
  uploadPhase,
  statusMessage,
  errorMessage,
  published,
  onRetry,
}: MediaUploadStatusBarProps) {
  return (
    <>
      {progress !== null && (
        <div className="space-y-2 rounded-2xl border border-[#6FAED4]/35 bg-[#0B121B]/85 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-[#6FAED4]">
            <span className="inline-flex items-center gap-2">
              <Loader2 className="h-4 w-4 animate-spin" />
              {uploadPhase === 'processing'
                ? 'Comprimiendo video o imagen en el servidor…'
                : `Subiendo archivo (${progress}%)…`}
            </span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6FAED4] to-[#E09F4B] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {statusMessage && (
        <p className="rounded-xl border border-emerald-500/35 bg-emerald-950/35 px-4 py-3 text-xs font-medium text-emerald-200">
          {statusMessage}
        </p>
      )}

      {errorMessage && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-500/35 bg-rose-950/35 px-4 py-3 text-xs text-rose-200">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-rose-500 px-3.5 py-1.5 font-semibold text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reintentar subida
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#9AA9BD]">
          Puedes guardar como borrador oculto y usar “Probar” antes de publicarlo al público.
        </p>
        <button
          type="submit"
          disabled={progress !== null}
          className="min-h-[44px] cursor-pointer rounded-full bg-[#E09F4B] px-7 py-3 text-sm font-bold text-[#0B121B] transition hover:bg-[#EFC27F] disabled:opacity-60"
        >
          {published ? 'Optimizar y Publicar' : 'Guardar Borrador'}
        </button>
      </div>
    </>
  );
}
