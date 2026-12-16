export type ServiceCategory =
  | 'drone'
  | 'fotografia'
  | 'video'
  | 'eventos'
  | 'marketing';

export type TimeSlot = 'manana' | 'tarde' | 'noche' | 'jornada';

export type AppointmentStatus =
  | 'pendiente'
  | 'confirmada'
  | 'completada'
  | 'cancelada';

export interface ServiceItem {
  id: number;
  slug: string;
  name: string;
  category: ServiceCategory;
  summary: string;
  description: string;
  priceCop: number | null;
  showPrice: boolean;
  priceLabel: string;
  durationHint: string;
  deliverables: string[];
  sortOrder: number;
  active: boolean;
  updatedAt: string;
}

export interface PortfolioItem {
  id: number;
  title: string;
  caption: string;
  category: ServiceCategory;
  mediaType: 'image' | 'video';
  fileUrl: string;
  posterUrl: string | null;
  aspectRatio: string;
  originalBytes: number;
  optimizedBytes: number;
  durationSeconds: number | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  projectGroup?: string | null;
  clientName?: string | null;
  packageBundle?: string | null;
  marketingSummary?: string | null;
  deletedAt?: string | null;
  createdAt: string;
}

export interface AppointmentItem {
  id: number;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  companyName: string | null;
  serviceSlug: string;
  eventDate: string;
  timeSlot: TimeSlot;
  locationCity: string;
  budgetRange: string | null;
  notes: string | null;
  status: AppointmentStatus;
  consentAcceptedAt: string;
  createdAt: string;
}

export interface AdminUser {
  userId: number;
  email: string;
  role: 'admin';
  fullName: string;
}

export type SiteSettings = Record<string, string>;

export const CATEGORY_LABELS: Record<ServiceCategory | 'all', string> = {
  all: 'Todo el Portafolio',
  drone: 'Tomas con Drones',
  fotografia: 'Fotografía Pro',
  video: 'Filmaciones & Publicidad',
  eventos: 'Eventos',
  marketing: 'Marketing Digital',
};

export const TIME_SLOT_LABELS: Record<TimeSlot, string> = {
  manana: 'Mañana (07:00 – 12:00)',
  tarde: 'Tarde (13:00 – 17:30)',
  noche: 'Nocturna / Hora Azul (18:00 – 22:00)',
  jornada: 'Jornada Completa (Día completo)',
};
