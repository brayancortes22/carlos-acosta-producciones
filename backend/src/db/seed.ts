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
    title: 'Horizonte Nocturno Urbano · Drone Cinema',
    caption: 'Toma aérea nocturna estabilizada con exposición balanceada para ciudad y arquitectura.',
    category: 'drone',
    mediaType: 'image',
    fileUrl: '/assets/aerial-night-plate.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 1,
    sortOrder: 1,
  },
  {
    title: 'Identidad & Dirección Visual C.A Producciones',
    caption: 'Espacio listo en tu CMS para reemplazar con tus últimas campañas publicitarias en WebP o MP4.',
    category: 'video',
    mediaType: 'image',
    fileUrl: '/assets/aerial-night-plate.webp',
    posterUrl: null,
    aspectRatio: '16:9',
    featured: 0,
    sortOrder: 2,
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

  if (seedFlag?.value === '1') {
    return;
  }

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
    const insertPortfolio = db.prepare(`
      INSERT INTO portfolio_items (
        title, caption, category, media_type, file_url, poster_url,
        aspect_ratio, original_bytes, optimized_bytes, featured, published, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, 235306, 235306, ?, 1, ?)
    `);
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
      );
    }
  }

  db.prepare("INSERT OR REPLACE INTO site_settings (key, value) VALUES ('initial_seed_v1', '1')").run();
}
