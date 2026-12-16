import { useState } from 'react';
import { FolderSync, ImageDown, Loader2, PackageCheck, UploadCloud } from 'lucide-react';
import { formatBytesCompact } from '../../utils/format';
import { BulkWebpResultGrid } from './BulkWebpResultGrid';
import { useBulkWebp } from './useBulkWebp';

const WIDTH_PRESETS = [
  { value: 1920, label: '1920px · Full HD' },
  { value: 1600, label: '1600px · Álbum Web' },
  { value: 1280, label: '1280px · Drive Ligero' },
];

export function BulkWebpOptimizer() {
  const bulk = useBulkWebp();
  const [dragOver, setDragOver] = useState(false);
  const supportsFolderPicker =
    typeof window !== 'undefined' && 'showDirectoryPicker' in window;

  const totalBefore = bulk.items.reduce((acc, it) => acc + it.originalBytes, 0);
  const totalAfter = bulk.items.reduce((acc, it) => acc + it.compressedBytes, 0);
  const ratio =
    totalBefore > 0 && totalBefore > totalAfter
      ? Math.round((1 - totalAfter / totalBefore) * 100)
      : 0;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/10 bg-[#0B1426]/80 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
              Procesamiento local en navegador · Drive / OneDrive
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F4EFE6]">
              Compresor Masivo a WebP Liviano
            </h2>
            <p className="mt-1 max-w-2xl text-xs text-[#C6D0DF]">
              Arrastra tus fotos pesadas. Se optimizan directo en tu equipo y puedes descargarlas en ZIP siempre disponible{supportsFolderPicker ? ' o guardarlas directo en tu carpeta local de Drive/OneDrive.' : '.'}
            </p>
          </div>

          {bulk.items.length > 0 && (
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-4 py-2.5 text-right">
              <p className="font-tech text-[10px] uppercase tracking-wider text-emerald-300">
                Ahorro acumulado ({bulk.items.length} fotos)
              </p>
              <p className="font-display text-lg font-bold text-white">
                -{ratio}% ({formatBytesCompact(totalBefore - totalAfter)})
              </p>
            </div>
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <span className="mb-2 block text-xs font-medium text-slate-300">Ancho máximo de salida</span>
            <div className="flex flex-wrap gap-2">
              {WIDTH_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => bulk.setMaxWidth(preset.value)}
                  className={`min-h-[44px] cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition ${
                    bulk.maxWidth === preset.value
                      ? 'bg-[#E09F4B] font-semibold text-[#0B121B]'
                      : 'border border-white/15 bg-white/5 text-[#C6D0DF] hover:border-[#6FAED4]/55'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-medium text-slate-300">Calidad WebP</span>
              <span className="font-tech text-[#38BDF8]">{Math.round(bulk.quality * 100)}%</span>
            </div>
            <input
              type="range"
              min={0.65}
              max={0.92}
              step={0.01}
              value={bulk.quality}
              onChange={(e) => bulk.setQuality(Number(e.target.value))}
              className="w-full accent-[#38BDF8]"
            />
          </div>
        </div>

        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files.length > 0) void bulk.processFiles(e.dataTransfer.files);
          }}
          className={`mt-5 flex min-h-[168px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
            dragOver
              ? 'border-[#38BDF8] bg-[#38BDF8]/10'
              : 'border-white/20 bg-black/20 hover:border-[#38BDF8]/50'
          }`}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.length) void bulk.processFiles(e.target.files);
              e.target.value = '';
            }}
          />
          {bulk.processing ? (
            <Loader2 className="h-9 w-9 animate-spin text-[#38BDF8]" />
          ) : (
            <UploadCloud className="h-9 w-9 text-[#38BDF8]" />
          )}
          <p className="mt-3 text-sm font-semibold text-white">
            Suelta tus imágenes aquí o haz clic para seleccionar en lote
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Convierte al instante a .webp sin consumir cuota ni ancho de banda del servidor
          </p>
        </label>

        {bulk.statusMessage && (
          <p className="mt-4 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">
            {bulk.statusMessage}
          </p>
        )}
        {bulk.errorMessage && (
          <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200">
            {bulk.errorMessage}
          </p>
        )}

        {bulk.items.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => void bulk.downloadZipAll()}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#E09F4B] px-5 py-2.5 text-xs font-bold text-[#0B121B] hover:bg-[#EFC27F]"
              >
                <PackageCheck className="h-4 w-4" /> Descargar lote (.zip)
              </button>
              {supportsFolderPicker && (
                <button
                  type="button"
                  onClick={() => void bulk.saveToSyncFolder()}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20"
                >
                  <FolderSync className="h-4 w-4" /> Guardar en carpeta Drive / OneDrive
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={bulk.clearAll}
              className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-xs text-slate-300 hover:border-rose-400/40 hover:text-rose-200"
            >
              Limpiar cola
            </button>
          </div>
        )}
      </section>

      {bulk.items.length > 0 && (
        <BulkWebpResultGrid
          items={bulk.items}
          onDownloadSingle={bulk.downloadSingle}
          onRemoveItem={bulk.removeItem}
        />
      )}

      {bulk.items.length === 0 && (
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-xs text-slate-400">
          <ImageDown className="h-4 w-4 shrink-0 text-[#38BDF8]" />
          <span>Ideal para respaldos de bodas, sesiones comerciales y archivos aéreos antes de subir a Google Drive o OneDrive.</span>
        </div>
      )}
    </div>
  );
}
