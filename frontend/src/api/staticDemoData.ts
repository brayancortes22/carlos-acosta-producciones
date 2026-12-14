import type { PortfolioItem, ServiceItem, SiteSettings } from '../types/studio';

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
  hero_kicker: 'C.A PRODUCCIONES · FILM STUDIO & AERIAL 4K',
  hero_title: 'Cine aéreo, óptica precisa y marca en movimiento',
  hero_subtitle:
    'Dirección audiovisual con drones FPV y cinema 4K, fotografía profesional, campañas publicitarias, cobertura de eventos y marketing digital.',
  founder_bio:
    'Productor audiovisual y piloto de drones en Colombia. Dirijo rodajes comerciales, cinematografía aérea y contenido estratégico diseñado para marcas, eventos y proyectos inmobiliarios.',
};

const NOW_ISO = '2026-01-15T12:00:00.000Z';

export const STATIC_DEMO_SERVICES: ServiceItem[] = [
  {
    id: 1,
    slug: 'filmacion-drones',
    name: 'Tomas y Filmaciones con Drones',
    category: 'drone',
    summary: 'Cinematografía aérea 4K y vuelos FPV estabilizados para marcas, arquitectura y turismo.',
    description:
      'Capturamos perspectivas aéreas de alta precisión con drones cinema y cinewhoop estabilizados.',
    priceCop: 450000,
    showPrice: true,
    priceLabel: 'Desde',
    durationHint: 'Media jornada (hasta 3 horas de rodaje aéreo)',
    deliverables: ['Secuencias aéreas 4K', 'Edición con etalonaje', 'Formatos 16:9 y 9:16'],
    sortOrder: 1,
    active: true,
    updatedAt: NOW_ISO,
  },
  {
    id: 2,
    slug: 'fotografia-profesional',
    name: 'Fotografía Profesional & Editorial',
    category: 'fotografia',
    summary: 'Retratos ejecutivos, producto, moda y fotografía arquitectónica con iluminación de estudio.',
    description: 'Sesiones fotográficas dirigidas para marcas personales, e-commerce y editorial.',
    priceCop: 380000,
    showPrice: true,
    priceLabel: 'Desde',
    durationHint: 'Sesión de 2 horas en estudio o locación',
    deliverables: ['20 fotografías en WebP', 'Iluminación controlada', 'Galería privada'],
    sortOrder: 2,
    active: true,
    updatedAt: NOW_ISO,
  },
  {
    id: 3,
    slug: 'filmaciones-comerciales',
    name: 'Filmaciones Profesionales & Publicidad',
    category: 'video',
    summary: 'Comerciales, spots publicitarios y videos corporativos con narrativa de alto impacto.',
    description: 'Producción integral multicámara en tierra hasta diseño sonoro y montaje final.',
    priceCop: 950000,
    showPrice: true,
    priceLabel: 'Desde',
    durationHint: 'Jornada de rodaje + postproducción completa',
    deliverables: ['Master comercial 4K', '3 adaptaciones verticales', 'Diseño sonoro'],
    sortOrder: 3,
    active: true,
    updatedAt: NOW_ISO,
  },
  {
    id: 4,
    slug: 'cobertura-eventos',
    name: 'Cobertura Audiovisual de Eventos',
    category: 'eventos',
    summary: 'Aftermovies, fotografía documental y registro aéreo para festivales, lanzamientos y bodas.',
    description: 'Equipo coordinado en tierra y aire para documentar momentos clave de eventos.',
    priceCop: 1200000,
    showPrice: false,
    priceLabel: 'Cotizar según duración y aforo',
    durationHint: 'Cobertura modular de 4 a 10 horas',
    deliverables: ['Aftermovie completo', 'Galería WebP en 72h', 'Clips rápidos en 24h'],
    sortOrder: 4,
    active: true,
    updatedAt: NOW_ISO,
  },
  {
    id: 5,
    slug: 'marketing-digital',
    name: 'Estrategia & Marketing Digital',
    category: 'marketing',
    summary: 'Contenido estratégico, calendarios visuales y pauta enfocada en posicionamiento y ventas.',
    description: 'Alineamos producción audiovisual con pauta segmentada y presencia coherente.',
    priceCop: 750000,
    showPrice: true,
    priceLabel: 'Plan mensual desde',
    durationHint: 'Acompañamiento mensual recurrente',
    deliverables: ['Planeación mensual', 'Grabación en locación', 'Métricas creativas'],
    sortOrder: 5,
    active: true,
    updatedAt: NOW_ISO,
  },
];

const itemBase = { originalBytes: 0, optimizedBytes: 0, durationSeconds: null, published: true, createdAt: NOW_ISO };

export const STATIC_DEMO_PORTFOLIO: PortfolioItem[] = [
  { ...itemBase, id: 1, sortOrder: 1, featured: true, category: 'drone', mediaType: 'video', aspectRatio: '16:9', title: 'Hacienda El Mirador · Reel Dron 4K', caption: 'Secuencia aérea estabilizada y tomas gimbal al atardecer entre montañas cafeteras.', fileUrl: '/assets/samples/reel-drone-finca.mp4', posterUrl: '/assets/carlos-fase-1-rodaje.webp', projectGroup: 'hacienda-el-mirador', clientName: 'Hacienda El Mirador · Quindío', packageBundle: 'Paquete Foto + Video 4K + Dron FPV', marketingSummary: 'Reel 9:16 + video horizontal 4K y galería WebP lista para reservas.' },
  { ...itemBase, id: 2, sortOrder: 2, featured: true, category: 'fotografia', mediaType: 'image', aspectRatio: '16:9', title: 'Hacienda El Mirador · Hora Azul Nocturna', caption: 'Serie fotográfica arquitectónica nocturna integrada al mismo paquete del cliente.', fileUrl: '/assets/aerial-night-plate.webp', posterUrl: null, projectGroup: 'hacienda-el-mirador', clientName: 'Hacienda El Mirador · Quindío', packageBundle: 'Paquete Foto + Video 4K + Dron FPV', marketingSummary: '18 fotografías WebP + tomas aéreas sincronizadas bajo un solo contrato.' },
  { ...itemBase, id: 3, sortOrder: 3, featured: true, category: 'fotografia', mediaType: 'image', aspectRatio: '16:9', title: 'Origen Café Especial · Foto Macro Estudio', caption: 'Fotografía comercial 100mm con iluminación controlada y fondo pizarra oscura.', fileUrl: '/assets/samples/cafe-origen-foto.webp', posterUrl: null, projectGroup: 'origen-cafe-especial', clientName: 'Origen Café Especial · Antioquia', packageBundle: 'Combo Producto + Spot Publicitario + Meta Ads', marketingSummary: 'Catálogo de e-commerce optimizado a WebP y piezas gráficas de pauta.' },
  { ...itemBase, id: 4, sortOrder: 4, featured: true, category: 'video', mediaType: 'video', aspectRatio: '16:9', title: 'Origen Café Especial · Spot Comercial 4K', caption: 'Clip publicitario de extracción y vapor listo para campañas de lanzamiento.', fileUrl: '/assets/samples/reel-comercial-cafe.mp4', posterUrl: '/assets/samples/cafe-origen-foto.webp', projectGroup: 'origen-cafe-especial', clientName: 'Origen Café Especial · Antioquia', packageBundle: 'Combo Producto + Spot Publicitario + Meta Ads', marketingSummary: 'Versión master 16:9 + 3 cortes verticales para Instagram y TikTok Ads.' },
  { ...itemBase, id: 5, sortOrder: 5, featured: true, category: 'eventos', mediaType: 'video', aspectRatio: '16:9', title: 'Boda Sofía & Mateo · Aftermovie Nocturno', caption: 'Resumen cinematográfico con audio ambiente, bengalas y recepción bajo luces cálidas.', fileUrl: '/assets/samples/reel-boda-andina.mp4', posterUrl: '/assets/samples/boda-andina-evento.webp', projectGroup: 'boda-sofia-mateo', clientName: 'Boda Sofía & Mateo · Eje Cafetero', packageBundle: 'Cobertura Evento: Aftermovie 4K + Galería Foto', marketingSummary: 'Clips inmediatos en 24h y álbum privado web en alta definición.' },
  { ...itemBase, id: 6, sortOrder: 6, featured: true, category: 'fotografia', mediaType: 'image', aspectRatio: '16:9', title: 'Boda Sofía & Mateo · Galería Documental', caption: 'Capturas espontáneas 85mm f/1.4 al crepúsculo en terraza andina.', fileUrl: '/assets/samples/boda-andina-evento.webp', posterUrl: null, projectGroup: 'boda-sofia-mateo', clientName: 'Boda Sofía & Mateo · Eje Cafetero', packageBundle: 'Cobertura Evento: Aftermovie 4K + Galería Foto', marketingSummary: 'Entrega digital WebP liviana con derechos de impresión completos.' },
  { ...itemBase, id: 7, sortOrder: 7, featured: true, category: 'video', mediaType: 'image', aspectRatio: '16:9', title: 'Marca Comercial Nova · Color & Montaje', caption: 'Montaje publicitario cuadro a cuadro con corrección de color Midnight Cinema.', fileUrl: '/assets/carlos-fase-2-edicion.webp', posterUrl: null, projectGroup: 'campana-marca-nova', clientName: 'Marca Comercial Nova', packageBundle: 'Combo Filmación Publicidad + Edición + Pauta', marketingSummary: 'Spot master 4K + adaptaciones verticales optimizadas para Meta Ads.' },
  { ...itemBase, id: 8, sortOrder: 8, featured: false, category: 'video', mediaType: 'image', aspectRatio: '16:9', title: 'Marca Comercial Nova · Set Cinema Gimbal', caption: 'Grabación multicámara en estudio con rig motorizado y monitoreo en vivo.', fileUrl: '/assets/props/camera-rig.webp', posterUrl: null, projectGroup: 'campana-marca-nova', clientName: 'Marca Comercial Nova', packageBundle: 'Combo Filmación Publicidad + Edición + Pauta', marketingSummary: 'Acompañamiento audiovisual mensual enfocado en conversión y marca.' },
  { ...itemBase, id: 9, sortOrder: 9, featured: true, category: 'marketing', mediaType: 'image', aspectRatio: '16:9', title: 'Torre Empresarial 93 · Catálogo & Pauta', caption: 'Entrega visual multiformato lista para lanzamiento inmobiliario y redes corporativas.', fileUrl: '/assets/carlos-fase-3-catalogo.webp', posterUrl: null, projectGroup: 'torre-empresarial-93', clientName: 'Constructora Altura S.A.S.', packageBundle: 'Paquete Corporativo: Fotografía + Drone + Marketing', marketingSummary: 'Estrategia visual completa con reels de lanzamiento y fichas web.' },
  { ...itemBase, id: 10, sortOrder: 10, featured: true, category: 'drone', mediaType: 'video', aspectRatio: '16:9', title: 'Torre Empresarial 93 · Sobrevuelo Nocturno', caption: 'Panorámica aérea nocturna con dron cinematográfico en hora azul sobre el valle.', fileUrl: '/assets/footer-aerial-loop.mp4', posterUrl: '/assets/footer-aerial-vista.webp', projectGroup: 'torre-empresarial-93', clientName: 'Constructora Altura S.A.S.', packageBundle: 'Paquete Corporativo: Fotografía + Drone + Marketing', marketingSummary: 'Tomas aéreas en MP4 FastStart integradas en campaña de pauta digital.' },
];

export function filterStaticPortfolio(category = 'all'): PortfolioItem[] {
  if (!category || category === 'all') return STATIC_DEMO_PORTFOLIO;
  return STATIC_DEMO_PORTFOLIO.filter((item) => item.category === category);
}
