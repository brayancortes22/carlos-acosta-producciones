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

export type MediaKind = 'image' | 'video';

export interface AuthSession {
  userId: number;
  email: string;
  role: 'admin';
  fullName: string;
}

export interface ServiceRecord {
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

export interface PortfolioItemRecord {
  id: number;
  title: string;
  caption: string;
  category: ServiceCategory;
  mediaType: MediaKind;
  fileUrl: string;
  posterUrl: string | null;
  aspectRatio: string;
  originalBytes: number;
  optimizedBytes: number;
  durationSeconds: number | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  projectGroup: string | null;
  clientName: string | null;
  packageBundle: string | null;
  marketingSummary: string | null;
  deletedAt?: string | null;
  createdAt: string;
}

export interface AppointmentRecord {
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

export type SiteSettingsMap = Record<string, string>;
