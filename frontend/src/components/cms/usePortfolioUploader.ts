import { useState } from 'react';
import { uploadPortfolioMedia } from '../../api/client';
import type { ServiceCategory } from '../../types/studio';
import { formatBytesCompact } from '../../utils/format';

export function usePortfolioUploader(onRefresh: () => Promise<void>) {
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('drone');
  const [clientName, setClientName] = useState('');
  const [packageBundle, setPackageBundle] = useState('');
  const [projectGroup, setProjectGroup] = useState('');
  const [marketingSummary, setMarketingSummary] = useState('');
  const [featured, setFeatured] = useState(true);
  const [published, setPublished] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [uploadPhase, setUploadPhase] = useState<'upload' | 'processing' | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const runUpload = async () => {
    if (!file) {
      setErrorMessage('Arrastra o selecciona primero una foto o un video para subir.');
      return;
    }

    setErrorMessage(null);
    setStatusMessage(null);
    setProgress(0);
    setUploadPhase('upload');

    try {
      const fd = new FormData();
      fd.append('title', title);
      fd.append('caption', caption);
      fd.append('category', category);
      if (clientName.trim()) fd.append('clientName', clientName.trim());
      if (packageBundle.trim()) fd.append('packageBundle', packageBundle.trim());
      if (projectGroup.trim()) fd.append('projectGroup', projectGroup.trim());
      if (marketingSummary.trim()) fd.append('marketingSummary', marketingSummary.trim());
      fd.append('featured', String(featured));
      fd.append('published', String(published));
      fd.append('media', file);

      const { item } = await uploadPortfolioMedia(fd, (pct, phase) => {
        setProgress(pct);
        setUploadPhase(phase);
      });
      setStatusMessage(
        published
          ? `Publicado en catálogo (${formatBytesCompact(item.originalBytes)} ➔ ${formatBytesCompact(item.optimizedBytes)}).`
          : `Guardado como borrador oculto (${formatBytesCompact(item.optimizedBytes)}).`,
      );
      setTitle('');
      setCaption('');
      setFile(null);
      await onRefresh();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Fallo al subir el archivo.');
    } finally {
      setProgress(null);
      setUploadPhase(null);
    }
  };

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();
    await runUpload();
  };

  return {
    title,
    setTitle,
    caption,
    setCaption,
    category,
    setCategory,
    clientName,
    setClientName,
    packageBundle,
    setPackageBundle,
    projectGroup,
    setProjectGroup,
    marketingSummary,
    setMarketingSummary,
    featured,
    setFeatured,
    published,
    setPublished,
    file,
    setFile,
    progress,
    uploadPhase,
    statusMessage,
    errorMessage,
    handleUpload,
    retryUpload: runUpload,
  };
}
