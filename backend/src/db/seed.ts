import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  if (!salt || !originalHex) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const original = Buffer.from(originalHex, 'hex');
  if (candidate.length !== original.length) return false;
  return crypto.timingSafeEqual(candidate, original);
}

const DEFAULT_SETTINGS: Array<[string, string]> = [
  ['brand_name', 'Carlos Acosta Producciones'],
  ['short_brand', 'C.A PRODUCCIONES'],
  ['founder_name', 'Carlos Eduardo Acosta'],
  ['email', 'acostamedinacarloseduardo@gmail.com'],
  ['phone_display', '+57 319 231 63 21'],
  ['whatsapp_number', '573192316321'],
  ['facebook_label', 'C.A Producciones'],
  ['facebook_url', 'https://www.facebook.com'],
  ['instagram_url', ''],
  ['youtube_url', ''],
  ['tiktok_url', ''],
  ['location_label', 'Colombia · Cobertura Nacional'],
  ['hero_kicker', 'C.A PRODUCCIONES · FILM STUDIO & AERIAL 4K'],
  ['hero_title', 'Cine aéreo, óptica precisa y marca en movimiento'],
  [
    'hero_subtitle',
    'Dirección audiovisual con drones FPV y cinema 4K, fotografía profesional, campañas publicitarias, cobertura de eventos y marketing digital.',
  ],
  [
    'founder_bio',
    'Productor audiovisual y piloto de drones en Colombia. Dirijo rodajes comerciales, cinematografía aérea y contenido estratégico diseñado para marcas, eventos y proyectos inmobiliarios.',
  ],
  ['privacy_policy_version', '2026-01'],
];

const DEFAULT_SERVICES = [
  {
    slug: 'filmacion-drones',
    name: 'Tomas y Filmaciones con Drones',
    category: 'drone',
    summary: 'Cinematografía aérea 4K y vuelos FPV estabilizados para marcas, arquitectura y turismo.',
    description:
      'Capturamos perspectivas aéreas de alta precisión con drones cinema y cinewhoop estabilizados, ideales para inmobiliarias, videoclips, lanzamientos comerciales y recorridos nocturnos.',
    priceCop: 450000,
    showPrice: 1,
    priceLabel: 'Desde',
    durationHint: 'Media jornada (hasta 3 horas de rodaje aéreo)',
    deliverables: [
      'Secuencias aéreas en 4K optimizadas para web y pauta',
      'Edición rítmica con corrección de color cinematográfica',
      'Entrega en formato horizontal 16:9 y vertical 9:16',
    ],
    sortOrder: 1,
  },
  {
    slug: 'fotografia-profesional',
    name: 'Fotografía Profesional & Editorial',
    category: 'fotografia',
    summary: 'Retratos ejecutivos, producto, moda y fotografía arquitectónica con iluminación de estudio.',
    description:
      'Sesiones fotográficas dirigidas para marcas personales, catálogos de producto, restaurantes y cobertura documental con retoque de color calibrado.',
    priceCop: 380000,
    showPrice: 1,
    priceLabel: 'Desde',
    durationHint: 'Sesión de 2 horas en estudio o locación',
    deliverables: [
      '20 fotografías finales en alta resolución y versión WebP liviana',
      'Curaduría de poses, encuadre e iluminación profesional',
      'Galería privada optimizada para publicación inmediata',
    ],
    sortOrder: 2,
  },
  {
    slug: 'filmaciones-comerciales',
    name: 'Filmaciones Profesionales & Publicidad',
    category: 'video',
    summary: 'Comerciales, spots publicitarios y videos corporativos con narrativa de alto impacto.',
    description:
      'Producción integral desde guión visual y grabación multicámara en tierra hasta diseño sonoro y montaje final listo para campañas digitales.',
    priceCop: 950000,
    showPrice: 1,
    priceLabel: 'Desde',
    durationHint: 'Jornada de rodaje + postproducción completa',
    deliverables: [
      'Pieza master comercial en 4K H.264/Web-ready',
      '3 adaptaciones verticales para Reels, TikTok y YouTube Shorts',
      'Diseño sonoro, titulaje y etalonaje profesional',
    ],
    sortOrder: 3,
  },
  {
    slug: 'cobertura-eventos',
    name: 'Cobertura Audiovisual de Eventos',
    category: 'eventos',
    summary: 'Aftermovies, fotografía documental y registro aéreo para festivales, lanzamientos y bodas.',
    description:
      'Equipo coordinado en tierra y aire para documentar momentos clave de eventos sociales, corporativos o masivos sin perder espontaneidad.',
    priceCop: 1200000,
    showPrice: 0,
    priceLabel: 'Cotizar según duración y aforo',
    durationHint: 'Cobertura modular de 4 a 10 horas',
    deliverables: [
      'Resumen audiovisual (Aftermovie) con audio ambiente y música licenciada',
      'Galería fotográfica completa editada en 72 horas',
      'Clips rápidos en 24 horas para difusión en redes',
    ],
    sortOrder: 4,
  },
  {
    slug: 'marketing-digital',
    name: 'Estrategia & Marketing Digital',
    category: 'marketing',
    summary: 'Contenido estratégico, calendarios visuales y pauta enfocada en posicionamiento y ventas.',
    description:
      'Alineamos la producción audiovisual de tu empresa con objetivos reales de alcance, pauta segmentada y presencia coherente en plataformas digitales.',
    priceCop: 750000,
    showPrice: 1,
    priceLabel: 'Plan mensual desde',
    durationHint: 'Acompañamiento mensual recurrente',
    deliverables: [
      'Planeación mensual de reels, piezas gráficas y guiones',
      'Paquete de grabación mensual en locación',
      'Reporte de métricas y optimización creativa',
    ],
    sortOrder: 5,
  },
];

const STARTER_PORTFOLIO = [
  {
    title: 'Hacienda El Mirador · Reel Dron 4K',
    caption: 'Secuencia aérea estabilizada y tomas gimbal al atardecer entre montañas cafeteras.',
    category: 'drone',
    mediaType: 'video',
    fileUrl: '/assets/samples/reel-drone-finca.mp4',
    posterUrl: '/assets/carlos-fase-1-rodaje.webp',
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 1,
    projectGroup: 'hacienda-el-mirador',
    clientName: 'Hacienda El Mirador · Quindío',
    packageBundle: 'Paquete Foto + Video 4K + Dron FPV',
    marketingSummary: 'Reel 9:16 + video horizontal 4K y galería WebP lista para reservas.',
  },
  {
    title: 'Hacienda El Mirador · Hora Azul Nocturna',
    caption: 'Serie fotográfica arquitectónica nocturna integrada al mismo paquete del cliente.',
    category: 'fotografia',
    mediaType: 'image',
    fileUrl: '/assets/aerial-night-plate.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 2,
    projectGroup: 'hacienda-el-mirador',
    clientName: 'Hacienda El Mirador · Quindío',
    packageBundle: 'Paquete Foto + Video 4K + Dron FPV',
    marketingSummary: '18 fotografías WebP + tomas aéreas sincronizadas bajo un solo contrato.',
  },
  {
    title: 'Origen Café Especial · Foto Macro Estudio',
    caption: 'Fotografía comercial 100mm con iluminación controlada y fondo pizarra oscura.',
    category: 'fotografia',
    mediaType: 'image',
    fileUrl: '/assets/samples/cafe-origen-foto.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 3,
    projectGroup: 'origen-cafe-especial',
    clientName: 'Origen Café Especial · Antioquia',
    packageBundle: 'Combo Producto + Spot Publicitario + Meta Ads',
    marketingSummary: 'Catálogo de e-commerce optimizado a WebP y piezas gráficas de pauta.',
  },
  {
    title: 'Origen Café Especial · Spot Comercial 4K',
    caption: 'Clip publicitario de extracción y vapor listo para campañas de lanzamiento.',
    category: 'video',
    mediaType: 'video',
    fileUrl: '/assets/samples/reel-comercial-cafe.mp4',
    posterUrl: '/assets/samples/cafe-origen-foto.webp',
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 4,
    projectGroup: 'origen-cafe-especial',
    clientName: 'Origen Café Especial · Antioquia',
    packageBundle: 'Combo Producto + Spot Publicitario + Meta Ads',
    marketingSummary: 'Versión master 16:9 + 3 cortes verticales para Instagram y TikTok Ads.',
  },
  {
    title: 'Boda Sofía & Mateo · Aftermovie Nocturno',
    caption: 'Resumen cinematográfico con audio ambiente, bengalas y recepción bajo luces cálidas.',
    category: 'eventos',
    mediaType: 'video',
    fileUrl: '/assets/samples/reel-boda-andina.mp4',
    posterUrl: '/assets/samples/boda-andina-evento.webp',
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 5,
    projectGroup: 'boda-sofia-mateo',
    clientName: 'Boda Sofía & Mateo · Eje Cafetero',
    packageBundle: 'Cobertura Evento: Aftermovie 4K + Galería Foto',
    marketingSummary: 'Clips inmediatos en 24h y álbum privado web en alta definición.',
  },
  {
    title: 'Boda Sofía & Mateo · Galería Documental',
    caption: 'Capturas espontáneas 85mm f/1.4 al crepúsculo en terraza andina.',
    category: 'fotografia',
    mediaType: 'image',
    fileUrl: '/assets/samples/boda-andina-evento.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 6,
    projectGroup: 'boda-sofia-mateo',
    clientName: 'Boda Sofía & Mateo · Eje Cafetero',
    packageBundle: 'Cobertura Evento: Aftermovie 4K + Galería Foto',
    marketingSummary: 'Entrega digital WebP liviana con derechos de impresión completos.',
  },
  {
    title: 'Marca Comercial Nova · Color & Montaje',
    caption: 'Montaje publicitario cuadro a cuadro con corrección de color Midnight Cinema.',
    category: 'video',
    mediaType: 'image',
    fileUrl: '/assets/carlos-fase-2-edicion.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 7,
    projectGroup: 'campana-marca-nova',
    clientName: 'Marca Comercial Nova',
    packageBundle: 'Combo Filmación Publicidad + Edición + Pauta',
    marketingSummary: 'Spot master 4K + adaptaciones verticales optimizadas para Meta Ads.',
  },
  {
    title: 'Marca Comercial Nova · Set Cinema Gimbal',
    caption: 'Grabación multicámara en estudio con rig motorizado y monitoreo en vivo.',
    category: 'video',
    mediaType: 'image',
    fileUrl: '/assets/props/camera-rig.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 0,
    sortOrder: 8,
    projectGroup: 'campana-marca-nova',
    clientName: 'Marca Comercial Nova',
    packageBundle: 'Combo Filmación Publicidad + Edición + Pauta',
    marketingSummary: 'Acompañamiento audiovisual mensual enfocado en conversión y marca.',
  },
  {
    title: 'Torre Empresarial 93 · Catálogo & Pauta',
    caption: 'Entrega visual multiformato lista para lanzamiento inmobiliario y redes corporativas.',
    category: 'marketing',
    mediaType: 'image',
    fileUrl: '/assets/carlos-fase-3-catalogo.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 9,
    projectGroup: 'torre-empresarial-93',
    clientName: 'Constructora Altura S.A.S.',
    packageBundle: 'Paquete Corporativo: Fotografía + Drone + Marketing',
    marketingSummary: 'Estrategia visual completa con reels de lanzamiento y fichas web.',
  },
  {
    title: 'Torre Empresarial 93 · Sobrevuelo Nocturno',
    caption: 'Panorámica aérea nocturna con dron cinematográfico en hora azul sobre el valle.',
    category: 'drone',
    mediaType: 'video',
    fileUrl: '/assets/footer-aerial-loop.mp4',
    posterUrl: '/assets/footer-aerial-vista.webp',
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 10,
    projectGroup: 'torre-empresarial-93',
    clientName: 'Constructora Altura S.A.S.',
    packageBundle: 'Paquete Corporativo: Fotografía + Drone + Marketing',
    marketingSummary: 'Tomas aéreas en MP4 FastStart integradas en campaña de pauta digital.',
  },
];

export function seedDatabase(db: DatabaseSync, config: AppConfig): void {
  const existingAdmin = db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get(config.adminEmail.toLowerCase()) as { id: number } | undefined;

  if (!existingAdmin) {
    db.prepare(
      'INSERT INTO users (email, password_hash, role, full_name) VALUES (?, ?, ?, ?)',
    ).run(
      config.adminEmail.toLowerCase(),
      hashPassword(config.adminInitialPassword),
      'admin',
      'Carlos Eduardo Acosta',
    );
  }

  const seedFlag = db
    .prepare("SELECT value FROM site_settings WHERE key = 'initial_seed_v1'")
    .get() as { value: string } | undefined;

  const insertSetting = db.prepare(
    'INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)',
  );
  for (const [key, value] of DEFAULT_SETTINGS) {
    insertSetting.run(key, value);
  }

  const insertPortfolio = db.prepare(`
    INSERT INTO portfolio_items (
      title, caption, category, media_type, file_url, poster_url,
      aspect_ratio, original_bytes, optimized_bytes, featured, published,
      sort_order, project_group, client_name, package_bundle, marketing_summary
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 180000, 92000, ?, 1, ?, ?, ?, ?, ?)
  `);

  const runStarterPortfolioInsert = () => {
    for (const item of STARTER_PORTFOLIO) {
      insertPortfolio.run(
        item.title,
        item.caption,
        item.category,
        item.mediaType,
        item.fileUrl,
        item.posterUrl,
        item.aspectRatio,
        item.featured,
        item.sortOrder,
        item.projectGroup,
        item.clientName,
        item.packageBundle,
        item.marketingSummary,
      );
    }
  };

  if (seedFlag?.value !== '1') {
    const insertService = db.prepare(`
      INSERT OR IGNORE INTO services (
        slug, name, category, summary, description, price_cop, show_price,
        price_label, duration_hint, deliverables_json, sort_order, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    for (const svc of DEFAULT_SERVICES) {
      insertService.run(
        svc.slug,
        svc.name,
        svc.category,
        svc.summary,
        svc.description,
        svc.priceCop,
        svc.showPrice,
        svc.priceLabel,
        svc.durationHint,
        JSON.stringify(svc.deliverables),
        svc.sortOrder,
      );
    }

    const countRow = db.prepare('SELECT COUNT(*) AS count FROM portfolio_items').get() as {
      count: number;
    };
    if (countRow.count === 0) {
      runStarterPortfolioInsert();
    }

    db.prepare("INSERT OR REPLACE INTO site_settings (key, value) VALUES ('initial_seed_v1', '1')").run();
  }

  const pkgFlag = db
    .prepare("SELECT value FROM site_settings WHERE key = 'starter_packages_v3'")
    .get() as { value: string } | undefined;

  if (pkgFlag?.value !== '1') {
    const existingRows = db
      .prepare('SELECT id, file_url, project_group FROM portfolio_items')
      .all() as Array<{ id: number; file_url: string; project_group: string | null }>;

    const onlyStarterAssets =
      existingRows.length > 0 &&
      existingRows.every((r) => !r.file_url.startsWith('/uploads/'));

    if (onlyStarterAssets) {
      db.prepare('DELETE FROM portfolio_items').run();
      runStarterPortfolioInsert();
    }
    db.prepare("INSERT OR REPLACE INTO site_settings (key, value) VALUES ('starter_packages_v2', '1')").run();
    db.prepare("INSERT OR REPLACE INTO site_settings (key, value) VALUES ('starter_packages_v3', '1')").run();
  }
}
