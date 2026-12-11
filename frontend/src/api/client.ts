import type {
  AdminUser,
  AppointmentItem,
  AppointmentStatus,
  PortfolioItem,
  ServiceCategory,
  ServiceItem,
  SiteSettings,
  TimeSlot,
} from '../types/studio';

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function requestJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(url, {
    credentials: 'include',
    ...init,
    headers: {
      ...(init.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(init.headers ?? {}),
    },
  });

  const data = (await response.json().catch(() => ({}))) as { error?: string } & T;
  if (!response.ok) {
    throw new ApiError(data.error ?? `Error HTTP ${response.status}`, response.status);
  }
  return data;
}

export function fetchPublicSite() {
  return requestJson<{ settings: SiteSettings; services: ServiceItem[] }>('/api/site');
}

export function fetchPortfolio(category = 'all') {
  const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
  return requestJson<{ items: PortfolioItem[] }>(`/api/portfolio${qs}`);
}

export function fetchSlotAvailability(date: string) {
  return requestJson<{ date: string; occupiedSlots: TimeSlot[] }>(
    `/api/appointments/availability?date=${encodeURIComponent(date)}`,
  );
}

export function submitAppointment(payload: {
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  companyName?: string;
  serviceSlug: string;
  eventDate: string;
  timeSlot: TimeSlot;
  locationCity: string;
  budgetRange?: string;
  notes?: string;
  consentAccepted: boolean;
  website_url?: string;
}) {
  return requestJson<{ appointment: AppointmentItem }>('/api/appointments', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginAdmin(email: string, password: string) {
  return requestJson<{ user: AdminUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function fetchCurrentAdmin() {
  return requestJson<{ authenticated?: boolean; user: AdminUser | null }>('/api/auth/me');
}

export function logoutAdmin() {
  return requestJson<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
}

export function fetchAdminServices() {
  return requestJson<{ services: ServiceItem[] }>('/api/cms/services');
}

export function updateAdminService(
  id: number,
  patch: Partial<{
    name: string;
    summary: string;
    description: string;
    priceCop: number | null;
    showPrice: boolean;
    priceLabel: string;
    durationHint: string;
    active: boolean;
  }>,
) {
  return requestJson<{ service: ServiceItem }>(`/api/cms/services/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export function fetchAdminPortfolio() {
  return requestJson<{ items: PortfolioItem[] }>('/api/cms/portfolio');
}

export function uploadPortfolioMedia(
  formData: FormData,
  onProgress?: (percent: number) => void,
): Promise<{ item: PortfolioItem }> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/cms/portfolio');
    xhr.withCredentials = true;

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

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

export function fetchAdminAppointments(status = 'all') {
  return requestJson<{ appointments: AppointmentItem[] }>(
    `/api/cms/appointments?status=${encodeURIComponent(status)}`,
  );
}

export function updateAppointmentStatus(id: number, status: AppointmentStatus) {
  return requestJson<{ appointment: AppointmentItem }>(`/api/cms/appointments/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
}

export function updateSiteSettings(settings: SiteSettings) {
  return requestJson<{ settings: SiteSettings }>('/api/cms/settings', {
    method: 'PATCH',
    body: JSON.stringify(settings),
  });
}
