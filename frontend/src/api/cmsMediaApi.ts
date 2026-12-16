import type { PortfolioItem, ServiceCategory } from '../types/studio';
import { apiUrl } from '../utils/assetUrl';
import { ApiError, getCrossOriginToken, requestJson } from './httpClient';

export function fetchAdminPortfolio() {
  return requestJson<{ items: PortfolioItem[] }>('/api/cms/portfolio');
}

export function fetchAdminPortfolioTrash() {
  return requestJson<{ items: PortfolioItem[] }>('/api/cms/portfolio/trash');
}

export function uploadPortfolioMedia(
  formData: FormData,
  onProgress?: (percent: number, phase: 'upload' | 'processing') => void,
): Promise<{ item: PortfolioItem }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', apiUrl('/api/cms/portfolio'));
    xhr.withCredentials = true;
    const crossToken = getCrossOriginToken();
    if (crossToken) xhr.setRequestHeader('Authorization', `Bearer ${crossToken}`);

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable || !onProgress) return;
      const pct = Math.round((event.loaded / event.total) * 100);
      onProgress(pct, pct >= 100 ? 'processing' : 'upload');
    };
    xhr.upload.onloadend = () => onProgress?.(100, 'processing');

    xhr.onload = () => {
      try {
        const parsed = JSON.parse(xhr.responseText || '{}') as {
          error?: string;
          item?: PortfolioItem;
        };
        if (xhr.status >= 200 && xhr.status < 300 && parsed.item) {
          resolve({ item: parsed.item });
          return;
        }
        reject(new ApiError(parsed.error ?? `Error HTTP ${xhr.status}`, xhr.status));
      } catch {
        reject(new ApiError('Respuesta inválida del servidor al subir archivo.', xhr.status));
      }
    };

    xhr.onerror = () => reject(new ApiError('Fallo de red al subir contenido.', 0));
    xhr.send(formData);
  });
}

export function updatePortfolioItem(
  id: number,
  patch: Partial<{
    title: string;
    caption: string;
    category: ServiceCategory;
    projectGroup: string | null;
    clientName: string | null;
    packageBundle: string | null;
    marketingSummary: string | null;
    featured: boolean;
    published: boolean;
  }>,
) {
  return requestJson<{ item: PortfolioItem }>(`/api/cms/portfolio/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export function deletePortfolioItem(id: number) {
  return requestJson<{ ok: boolean }>(`/api/cms/portfolio/${id}`, { method: 'DELETE' });
}

export function restorePortfolioItem(id: number) {
  return requestJson<{ item: PortfolioItem }>(`/api/cms/portfolio/${id}/restore`, {
    method: 'POST',
  });
}

export function purgePortfolioItem(id: number) {
  return requestJson<{ ok: boolean }>(`/api/cms/portfolio/${id}/purge`, {
    method: 'DELETE',
  });
}
