import type { PortfolioItem, ServiceItem, SiteSettings } from '../types/studio';
import { STATIC_DEMO_PORTFOLIO } from './staticDemoPortfolio';

export { STATIC_DEMO_PORTFOLIO };

export const STATIC_DEMO_SETTINGS: SiteSettings = {
  brand_name: 'Carlos Acosta Producciones',
  short_brand: 'C.A PRODUCCIONES',
  founder_name: 'Carlos Eduardo Acosta',
  email: 'acostamedinacarloseduardo@gmail.com',
  phone_display: '+57 319 231 63 21',
  whatsapp_number: '573192316321',
  facebook_label: 'C.A Producciones',
  facebook_url: 'https://www.facebook.com',
  instagram_url: '',
  youtube_url: '',
  tiktok_url: '',
  location_label: 'Colombia · Cobertura Nacional',
  hero_kicker: 'Estudio Audiovisual · Tierra & Aire 4K',
  hero_title: 'Cine aéreo, fotografía comercial y video que posiciona tu marca',
  hero_subtitle:
    'Producciones 4K con drones estabilizados, retratos editoriales, comerciales publicitarios y cobertura integral de eventos en Colombia.',
  founder_bio:
    'Productor audiovisual y piloto de drones en Colombia. Dirijo rodajes comerciales, cinematografía aérea y contenido estratégico diseñado para marcas, eventos y proyectos inmobiliarios.',
  years_experience: '8+',
  uaeac_license: '',
  featured_clients:
    'Hacienda El Mirador · Origen Café Especial · Constructora Altura S.A.S.',
};

const NOW_ISO = '2026-01-15T12:00:00.000Z';

export const STATIC_DEMO_SERVICES: ServiceItem[] = [
  { id: 1, slug: 'filmacion-drones', name: 'Tomas y Filmaciones con Drones', category: 'drone', summary: 'Cinematografía aérea 4K y vuelos FPV estabilizados para marcas, arquitectura y turismo.', description: 'Capturamos perspectivas aéreas de alta precisión con drones cinema y cinewhoop estabilizados.', priceCop: 450000, showPrice: true, priceLabel: 'Desde', durationHint: 'Media jornada (hasta 3 horas de rodaje aéreo)', deliverables: ['Secuencias aéreas 4K', 'Edición y corrección de color', 'Formatos horizontal y vertical'], sortOrder: 1, active: true, updatedAt: NOW_ISO },
  { id: 2, slug: 'fotografia-profesional', name: 'Fotografía Profesional & Editorial', category: 'fotografia', summary: 'Retratos ejecutivos, producto, moda y fotografía arquitectónica con iluminación de estudio.', description: 'Sesiones fotográficas dirigidas para marcas personales, catálogos comerciales y editorial.', priceCop: 380000, showPrice: true, priceLabel: 'Desde', durationHint: 'Sesión de 2 horas en estudio o locación', deliverables: ['20 fotografías editadas en alta resolución', 'Iluminación de estudio controlada', 'Galería digital privada'], sortOrder: 2, active: true, updatedAt: NOW_ISO },
  { id: 3, slug: 'filmaciones-comerciales', name: 'Filmaciones Profesionales & Publicidad', category: 'video', summary: 'Comerciales, spots publicitarios y videos corporativos con narrativa visual de alto impacto.', description: 'Producción integral multicámara en tierra hasta diseño sonoro y montaje final.', priceCop: 950000, showPrice: true, priceLabel: 'Desde', durationHint: 'Jornada de rodaje + postproducción completa', deliverables: ['Video comercial principal 4K', '3 adaptaciones verticales para redes', 'Diseño sonoro y mezcla'], sortOrder: 3, active: true, updatedAt: NOW_ISO },
  { id: 4, slug: 'cobertura-eventos', name: 'Cobertura Audiovisual de Eventos', category: 'eventos', summary: 'Videos resumen, fotografía documental y registro aéreo para festivales, lanzamientos y bodas.', description: 'Equipo coordinado en tierra y aire para documentar los momentos clave de cada evento.', priceCop: 1200000, showPrice: false, priceLabel: 'Cotizar según duración y aforo', durationHint: 'Cobertura modular de 4 a 10 horas', deliverables: ['Video resumen cinematográfico', 'Galería digital en 72 horas', 'Clips breves en 24 horas'], sortOrder: 4, active: true, updatedAt: NOW_ISO },
  { id: 5, slug: 'marketing-digital', name: 'Estrategia & Marketing Digital', category: 'marketing', summary: 'Contenido estratégico, calendarios visuales y piezas enfocadas en posicionamiento y ventas.', description: 'Alineamos producción audiovisual con pauta segmentada y presencia digital coherente.', priceCop: 750000, showPrice: true, priceLabel: 'Plan mensual desde', durationHint: 'Acompañamiento mensual recurrente', deliverables: ['Planeación visual mensual', 'Jornada de grabación en locación', 'Seguimiento de desempeño creativo'], sortOrder: 5, active: true, updatedAt: NOW_ISO },
];

export function filterStaticPortfolio(category = 'all'): PortfolioItem[] {
  if (!category || category === 'all') return STATIC_DEMO_PORTFOLIO;
  return STATIC_DEMO_PORTFOLIO.filter((item) => item.category === category);
}
