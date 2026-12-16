import { useState } from 'react';
import { deletePortfolioItem, updatePortfolioItem } from '../../api/client';
import type { PortfolioItem } from '../../types/studio';
import { PortfolioLightbox } from '../catalog/PortfolioLightbox';
import { MediaCategoryPills } from './MediaCategoryPills';
import { MediaDropzonePreview } from './MediaDropzonePreview';
import { MediaUploadStatusBar } from './MediaUploadStatusBar';
import { PortfolioAdminCard } from './PortfolioAdminCard';
import { PortfolioEditModal } from './PortfolioEditModal';
import { PortfolioPackageFields } from './PortfolioPackageFields';
import { PortfolioStatsStrip } from './PortfolioStatsStrip';
import { PortfolioTrashPanel } from './PortfolioTrashPanel';
import { usePortfolioUploader } from './usePortfolioUploader';

interface MediaUploaderCardProps {
  items: PortfolioItem[];
  trashedItems: PortfolioItem[];
  maxUploadMb: number;
  onRefresh: () => Promise<void>;
}

export function MediaUploaderCard({
  items,
  trashedItems,
  maxUploadMb,
  onRefresh,
}: MediaUploaderCardProps) {
  const uploader = usePortfolioUploader(onRefresh);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [previewItem, setPreviewItem] = useState<PortfolioItem | null>(null);

  const handleTogglePublished = async (item: PortfolioItem) => {
    await updatePortfolioItem(item.id, { published: !item.published });
    await onRefresh();
  };

  const handleDelete = async (id: number) => {
    await deletePortfolioItem(id);
    await onRefresh();
  };

  return (
    <div className="space-y-8">
      <PortfolioStatsStrip items={items} />

      <form
        onSubmit={uploader.handleUpload}
        className="curatorial-card space-y-6 rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E09F4B]">
              Subida y optimización automática (máx. {maxUploadMb} MB por archivo)
            </p>
            <h2 className="font-display mt-1 text-xl font-bold text-[#F4EFE6] sm:text-2xl">
              Agrega fotos o videos al catálogo
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-[#F4EFE6]">
              <input
                type="checkbox"
                checked={uploader.featured}
                onChange={(e) => uploader.setFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#E09F4B]"
              />
              Mostrar primero
            </label>
            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-[#F4EFE6]">
              <input
                type="checkbox"
                checked={uploader.published}
                onChange={(e) => uploader.setPublished(e.target.checked)}
                className="h-4 w-4 accent-[#E09F4B]"
              />
              Publicar de inmediato
            </label>
          </div>
        </div>

        <MediaDropzonePreview file={uploader.file} onSelectFile={uploader.setFile} />
        <MediaCategoryPills selected={uploader.category} onSelect={uploader.setCategory} />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="text-sm">
            <span className="mb-1.5 block text-[#C6D0DF]">Título de la producción *</span>
            <input
              required
              value={uploader.title}
              onChange={(e) => uploader.setTitle(e.target.value)}
              placeholder="Ej. Sobrevuelo Atardecer Hacienda"
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-2.5 text-[#F4EFE6]"
            />
          </label>
          <label className="text-sm">
            <span className="mb-1.5 block text-[#C6D0DF]">Descripción breve</span>
            <input
              value={uploader.caption}
              onChange={(e) => uploader.setCaption(e.target.value)}
              placeholder="Locación, estilo de toma o resultado"
              className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B121B]/90 px-4 py-2.5 text-[#F4EFE6]"
            />
          </label>
        </div>

        <PortfolioPackageFields
          existingItems={items}
          clientName={uploader.clientName}
          packageBundle={uploader.packageBundle}
          projectGroup={uploader.projectGroup}
          marketingSummary={uploader.marketingSummary}
          onChangeClientName={uploader.setClientName}
          onChangePackageBundle={uploader.setPackageBundle}
          onChangeProjectGroup={uploader.setProjectGroup}
          onChangeMarketingSummary={uploader.setMarketingSummary}
        />

        <MediaUploadStatusBar
          progress={uploader.progress}
          uploadPhase={uploader.uploadPhase}
          statusMessage={uploader.statusMessage}
          errorMessage={uploader.errorMessage}
          published={uploader.published}
          onRetry={uploader.retryUpload}
        />
      </form>

      <div>
        <h3 className="font-display mb-4 text-lg font-bold text-[#F4EFE6]">
          Biblioteca activa ({items.length})
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <PortfolioAdminCard
              key={item.id}
              item={item}
              onTogglePublished={handleTogglePublished}
              onPreview={setPreviewItem}
              onEdit={setEditingItem}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>

      <PortfolioTrashPanel trashedItems={trashedItems} onRefresh={onRefresh} />

      {editingItem && (
        <PortfolioEditModal
          item={editingItem}
          existingItems={items}
          onClose={() => setEditingItem(null)}
          onSaved={onRefresh}
        />
      )}

      <PortfolioLightbox items={items} activeItem={previewItem} onSelect={setPreviewItem} />
    </div>
  );
}
