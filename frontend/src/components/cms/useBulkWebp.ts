import { useEffect, useState } from 'react';
import { buildZipBlob } from '../../utils/zipBuilder';

export interface CompressedWebpItem {
  id: string;
  originalName: string;
  webpName: string;
  originalBytes: number;
  compressedBytes: number;
  width: number;
  height: number;
  blob: Blob;
  previewUrl: string;
}

interface DirectoryHandleLike {
  name: string;
  getFileHandle: (name: string, options: { create: boolean }) => Promise<{
    createWritable: () => Promise<{
      write: (data: Blob) => Promise<void>;
      close: () => Promise<void>;
    }>;
  }>;
}

function toWebpFilename(originalName: string): string {
  const base = originalName.replace(/\.[^/.]+$/, '').trim() || 'imagen';
  return `${base.replace(/[^\w\- áéíóúÁÉÍÓÚñÑ]/g, '-')}.webp`;
}

async function convertFileToWebp(
  file: File,
  maxWidth: number,
  quality: number,
): Promise<CompressedWebpItem> {
  const bitmap = await createImageBitmap(file);
  const scale = bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    bitmap.close();
    throw new Error('Contexto gráfico no disponible.');
  }

  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => (result ? resolve(result) : reject(new Error('Error codificando WebP.'))),
      'image/webp',
      quality,
    );
  });

  return {
    id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 8)}`,
    originalName: file.name,
    webpName: toWebpFilename(file.name),
    originalBytes: file.size,
    compressedBytes: blob.size,
    width,
    height,
    blob,
    previewUrl: URL.createObjectURL(blob),
  };
}

export function useBulkWebp() {
  const [items, setItems] = useState<CompressedWebpItem[]>([]);
  const [maxWidth, setMaxWidth] = useState<number>(1600);
  const [quality, setQuality] = useState<number>(0.82);
  const [processing, setProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      items.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [items]);

  const processFiles = async (fileList: FileList | File[]) => {
    const candidates = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (candidates.length === 0) {
      setErrorMessage('Selecciona imágenes válidas (JPG, PNG, HEIC o WebP).');
      return;
    }

    setProcessing(true);
    setErrorMessage(null);
    setStatusMessage(`Comprimiendo ${candidates.length} fotografía(s) en tu navegador…`);

    try {
      const results: CompressedWebpItem[] = [];
      for (const file of candidates) {
        results.push(await convertFileToWebp(file, maxWidth, quality));
      }
      setItems((prev) => [...results, ...prev]);
      setStatusMessage(
        `${results.length} fotografía(s) convertidas a WebP liviano. Listas para Drive o OneDrive.`,
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Fallo al comprimir lote.');
    } finally {
      setProcessing(false);
    }
  };

  const downloadSingle = (item: CompressedWebpItem) => {
    const url = URL.createObjectURL(item.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = item.webpName;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const downloadZipAll = async () => {
    if (items.length === 0) return;
    const entries = await Promise.all(
      items.map(async (item) => ({
        name: item.webpName,
        data: new Uint8Array(await item.blob.arrayBuffer()),
      })),
    );
    const zipBlob = buildZipBlob(entries);
    const url = URL.createObjectURL(zipBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ca-producciones-webp-${new Date().toISOString().slice(0, 10)}.zip`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const saveToSyncFolder = async () => {
    const picker = (window as unknown as { showDirectoryPicker?: () => Promise<DirectoryHandleLike> })
      .showDirectoryPicker;
    if (!picker) {
      setErrorMessage(
        'Tu navegador no permite escritura directa en carpetas locales. Usa "Descargar ZIP" y súbelo a Drive/OneDrive.',
      );
      return;
    }
    try {
      const dir = await picker();
      for (const item of items) {
        const handle = await dir.getFileHandle(item.webpName, { create: true });
        const writable = await handle.createWritable();
        await writable.write(item.blob);
        await writable.close();
      }
      setStatusMessage(
        `Guardado directo en "${dir.name}": ${items.length} archivos .webp sincronizándose con la nube.`,
      );
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      setErrorMessage('No se pudo escribir en la carpeta seleccionada.');
    }
  };

  const removeItem = (id: string) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((it) => it.id !== id);
    });
  };

  const clearAll = () => {
    items.forEach((it) => URL.revokeObjectURL(it.previewUrl));
    setItems([]);
    setStatusMessage(null);
  };

  return {
    items,
    maxWidth,
    setMaxWidth,
    quality,
    setQuality,
    processing,
    statusMessage,
    errorMessage,
    processFiles,
    downloadSingle,
    downloadZipAll,
    saveToSyncFolder,
    removeItem,
    clearAll,
  };
}
