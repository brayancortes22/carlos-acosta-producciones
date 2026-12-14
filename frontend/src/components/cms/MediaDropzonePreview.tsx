import { useEffect, useState } from 'react';
import { CheckCircle2, Film, ImagePlus, UploadCloud, X } from 'lucide-react';
import { formatBytesCompact } from '../../utils/format';

interface MediaDropzonePreviewProps {
  file: File | null;
  onSelectFile: (file: File | null) => void;
}

export function MediaDropzonePreview({ file, onSelectFile }: MediaDropzonePreviewProps) {
  const [draggingOver, setDraggingOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDraggingOver(false);
    const dropped = event.dataTransfer.files?.[0] ?? null;
    if (dropped) onSelectFile(dropped);
  };

  if (file && previewUrl) {
    const isVideo = file.type.startsWith('video/');
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-[#38BDF8]/40 bg-[#050A14]/90 p-4 sm:flex-row sm:items-center">
        <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl bg-black sm:w-44">
          {isVideo ? (
            <video src={previewUrl} muted loop autoPlay playsInline className="h-full w-full object-cover" />
          ) : (
            <img src={previewUrl} alt={file.name} className="h-full w-full object-cover" />
          )}
          <span className="font-tech absolute left-2 top-2 rounded bg-black/80 px-2 py-0.5 text-[10px] text-[#38BDF8]">
            {isVideo ? 'VIDEO RAW' : 'IMAGEN RAW'}
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <p className="inline-flex items-center gap-1.5 font-tech text-[11px] uppercase tracking-wider text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Archivo listo para compresión inteligente
          </p>
          <p className="truncate font-display text-sm font-bold text-white">{file.name}</p>
          <p className="text-xs text-slate-300">
            Peso original: <span className="font-semibold text-[#FBBF24]">{formatBytesCompact(file.size)}</span>
            {' · '}
            Salida automática a{' '}
            <span className="font-semibold text-[#38BDF8]">
              {isVideo ? 'MP4 H.264 + Poster WebP' : 'WebP <=1600px'}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectFile(null)}
          className="inline-flex cursor-pointer items-center gap-1 self-start rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 transition hover:border-rose-400 hover:text-rose-200 sm:self-center"
        >
          <X className="h-3.5 w-3.5" />
          Quitar
        </button>
      </div>
    );
  }

  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setDraggingOver(true);
      }}
      onDragLeave={() => setDraggingOver(false)}
      onDrop={handleDrop}
      className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-all ${
        draggingOver
          ? 'scale-[1.01] border-[#38BDF8] bg-[#38BDF8]/10 shadow-[0_0_28px_rgba(56,189,248,0.2)]'
          : 'border-white/20 bg-[#04060A]/65 hover:border-[#38BDF8]/60 hover:bg-[#0B162C]/60'
      }`}
    >
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/quicktime,video/webm"
        onChange={(e) => onSelectFile(e.target.files?.[0] ?? null)}
        className="sr-only"
      />
      <div className="mb-3 flex items-center gap-2 rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-3 text-[#38BDF8] transition group-hover:scale-105">
        <UploadCloud className="h-6 w-6" />
      </div>
      <p className="font-display text-sm font-bold text-white sm:text-base">
        Arrastra aquí tus fotos o videos, o{' '}
        <span className="text-[#38BDF8] underline underline-offset-4">haz clic para elegir</span>
      </p>
      <p className="mt-1.5 flex flex-wrap items-center justify-center gap-3 font-tech text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <ImagePlus className="h-3 w-3 text-[#38BDF8]" /> JPG / PNG / WebP / AVIF
        </span>
        <span className="inline-flex items-center gap-1">
          <Film className="h-3 w-3 text-[#FBBF24]" /> MP4 / MOV / WebM
        </span>
        <span>· El archivo pesado original se borra al optimizar</span>
      </p>
    </label>
  );
}
