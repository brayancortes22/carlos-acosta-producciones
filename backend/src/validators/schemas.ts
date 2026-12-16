import { z } from 'zod';

const categories = ['drone', 'fotografia', 'video', 'eventos', 'marketing'] as const;
const timeSlots = ['manana', 'tarde', 'noche', 'jornada'] as const;
const appointmentStatuses = ['pendiente', 'confirmada', 'completada', 'cancelada'] as const;

export const loginSchema = z.object({
  email: z.string().trim().email('Correo electrónico inválido').max(160),
  password: z.string().min(6, 'Contraseña demasiado corta').max(128),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(6, 'Ingresa tu contraseña actual').max(128),
  newPassword: z
    .string()
    .min(8, 'La nueva contraseña debe tener mínimo 8 caracteres')
    .max(128),
});

export const createServiceSchema = z.object({
  name: z.string().trim().min(3, 'Nombre requerido').max(120),
  category: z.enum(categories),
  summary: z.string().trim().min(5, 'Resumen requerido').max(260),
  description: z.string().trim().max(2000).default(''),
  priceCop: z.number().int().min(0).max(500_000_000).nullable().default(null),
  showPrice: z.boolean().default(true),
  priceLabel: z.string().trim().min(1).max(80).default('Desde'),
  durationHint: z.string().trim().max(160).default(''),
  deliverables: z.array(z.string().trim().min(2).max(200)).max(10).default([]),
});

export const serviceUpdateSchema = z.object({
  name: z.string().trim().min(3).max(120).optional(),
  summary: z.string().trim().min(5).max(260).optional(),
  description: z.string().trim().min(10).max(2000).optional(),
  priceCop: z.number().int().min(0).max(500_000_000).nullable().optional(),
  showPrice: z.boolean().optional(),
  priceLabel: z.string().trim().min(1).max(80).optional(),
  durationHint: z.string().trim().max(160).optional(),
  deliverables: z.array(z.string().trim().min(2).max(200)).max(10).optional(),
  active: z.boolean().optional(),
});

export const createPortfolioMetaSchema = z.object({
  title: z.string().trim().min(3, 'Título requerido').max(140),
  caption: z.string().trim().max(600).default(''),
  category: z.enum(categories),
  projectGroup: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  clientName: z
    .string()
    .trim()
    .max(140)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  packageBundle: z
    .string()
    .trim()
    .max(180)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  marketingSummary: z
    .string()
    .trim()
    .max(420)
    .optional()
    .transform((v) => (v && v.length > 0 ? v : null)),
  featured: z
    .union([z.boolean(), z.enum(['true', 'false', '1', '0'])])
    .optional()
    .transform((v) => v === true || v === 'true' || v === '1'),
  published: z
    .union([z.boolean(), z.enum(['true', 'false', '1', '0'])])
    .optional()
    .transform((v) => (v === undefined ? true : v === true || v === 'true' || v === '1')),
});

export const updatePortfolioSchema = z.object({
  title: z.string().trim().min(3).max(140).optional(),
  caption: z.string().trim().max(600).optional(),
  category: z.enum(categories).optional(),
  projectGroup: z.string().trim().max(80).nullable().optional(),
  clientName: z.string().trim().max(140).nullable().optional(),
  packageBundle: z.string().trim().max(180).nullable().optional(),
  marketingSummary: z.string().trim().max(420).nullable().optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
});

export const createAppointmentSchema = z.object({
  clientName: z.string().trim().min(2, 'Nombre requerido').max(120),
  clientEmail: z
    .string()
    .trim()
    .max(160)
    .optional()
    .default('')
    .refine(
      (v) => v === '' || z.string().email().safeParse(v).success,
      'Correo inválido',
    ),
  clientPhone: z.string().trim().min(7, 'Teléfono o WhatsApp inválido').max(30),
  companyName: z.string().trim().max(120).optional().nullable(),
  serviceSlug: z.string().trim().min(2).max(80),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha esperado YYYY-MM-DD'),
  timeSlot: z.enum(timeSlots),
  locationCity: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default('Por confirmar')
    .transform((v) => (v && v.length >= 2 ? v : 'Por confirmar')),
  budgetRange: z.string().trim().max(80).optional().nullable(),
  notes: z.string().trim().max(1200).optional().nullable(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: 'Debes aceptar la Política de Tratamiento de Datos (Ley 1581 de 2012).',
    }),
  }),
  website_url: z.string().optional(),
});

export const updateAppointmentStatusSchema = z.object({
  status: z.enum(appointmentStatuses),
});

export const updateAppointmentDetailsSchema = z.object({
  status: z.enum(appointmentStatuses).optional(),
  eventDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato YYYY-MM-DD')
    .optional(),
  timeSlot: z.enum(timeSlots).optional(),
  notes: z.string().trim().max(1200).nullable().optional(),
});

export const updateSettingsSchema = z.record(
  z.string().trim().min(1).max(60),
  z.string().trim().max(2000),
);
