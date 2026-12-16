import type {
  AppointmentItem,
  PortfolioItem,
  ServiceItem,
  SiteSettings,
  TimeSlot,
} from '../types/studio';
import { assetUrl } from '../utils/assetUrl';
import { requestJson, StaticHostFallbackError } from './httpClient';
import {
  filterStaticPortfolio,
  STATIC_DEMO_SERVICES,
  STATIC_DEMO_SETTINGS,
} from './staticDemoData';

function normalizePortfolioItem(item: PortfolioItem): PortfolioItem {
  return {
    ...item,
    fileUrl: assetUrl(item.fileUrl),
    posterUrl: item.posterUrl ? assetUrl(item.posterUrl) : null,
  };
}

export async function fetchPublicSite() {
  try {
    return await requestJson<{ settings: SiteSettings; services: ServiceItem[] }>('/api/site');
  } catch (err) {
    if (err instanceof StaticHostFallbackError) {
      return { settings: STATIC_DEMO_SETTINGS, services: STATIC_DEMO_SERVICES };
    }
    throw err;
  }
}

export async function fetchPortfolio(category = 'all') {
  const qs = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
  try {
    const res = await requestJson<{ items: PortfolioItem[] }>(`/api/portfolio${qs}`);
    return { items: res.items.map(normalizePortfolioItem) };
  } catch (err) {
    if (err instanceof StaticHostFallbackError) {
      return { items: filterStaticPortfolio(category).map(normalizePortfolioItem) };
    }
    throw err;
  }
}

export async function fetchSlotAvailability(date: string) {
  try {
    return await requestJson<{ date: string; occupiedSlots: TimeSlot[] }>(
      `/api/appointments/availability?date=${encodeURIComponent(date)}`,
    );
  } catch (err) {
    if (err instanceof StaticHostFallbackError) {
      return { date, occupiedSlots: [] };
    }
    throw err;
  }
}

export function submitAppointment(payload: {
  clientName: string;
  clientEmail?: string;
  clientPhone: string;
  companyName?: string;
  serviceSlug: string;
  eventDate: string;
  timeSlot: TimeSlot;
  locationCity?: string;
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
