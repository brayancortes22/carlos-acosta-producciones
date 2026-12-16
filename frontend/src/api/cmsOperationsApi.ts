import type {
  AdminUser,
  AppointmentItem,
  AppointmentStatus,
  ServiceCategory,
  ServiceItem,
  SiteSettings,
  TimeSlot,
} from '../types/studio';
import {
  fetchAuthorizedBlob,
  requestJson,
  setCrossOriginToken,
} from './httpClient';

export interface StorageStatsResponse {
  dbBytes: number;
  uploadsBytes: number;
  totalBytes: number;
  quotaMb: number;
  maxUploadMb: number;
  portfolioCount: number;
  trashCount: number;
}

export async function loginAdmin(email: string, password: string) {
  const res = await requestJson<{ user: AdminUser; token?: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  setCrossOriginToken(res.token ?? null);
  return { user: res.user };
}

export function fetchCurrentAdmin() {
  return requestJson<{ authenticated?: boolean; user: AdminUser | null }>('/api/auth/me');
}

export function changeAdminPassword(currentPassword: string, newPassword: string) {
  return requestJson<{ ok: boolean }>('/api/auth/change-password', {
    method: 'POST',
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}

export async function logoutAdmin() {
  try {
    return await requestJson<{ ok: boolean }>('/api/auth/logout', { method: 'POST' });
  } finally {
    setCrossOriginToken(null);
  }
}

export function fetchAdminServices() {
  return requestJson<{ services: ServiceItem[] }>('/api/cms/services');
}

export function createAdminService(payload: {
  name: string;
  category: ServiceCategory;
  summary: string;
  description?: string;
  priceCop: number | null;
  showPrice: boolean;
  priceLabel: string;
  durationHint?: string;
  deliverables?: string[];
}) {
  return requestJson<{ service: ServiceItem }>('/api/cms/services', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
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

export function deleteAdminService(id: number) {
  return requestJson<{ ok: boolean }>(`/api/cms/services/${id}`, { method: 'DELETE' });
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

export function updateAppointmentDetails(
  id: number,
  patch: Partial<{
    status: AppointmentStatus;
    eventDate: string;
    timeSlot: TimeSlot;
    notes: string;
  }>,
) {
  return requestJson<{ appointment: AppointmentItem }>(`/api/cms/appointments/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  });
}

export function updateSiteSettings(settings: SiteSettings) {
  return requestJson<{ settings: SiteSettings }>('/api/cms/settings', {
    method: 'PATCH',
    body: JSON.stringify(settings),
  });
}

export function fetchStorageStats() {
  return requestJson<StorageStatsResponse>('/api/cms/storage');
}

export function downloadStudioBackup() {
  return fetchAuthorizedBlob('/api/cms/backup');
}
