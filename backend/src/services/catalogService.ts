import type { DatabaseSync } from 'node:sqlite';
import type {
  PortfolioItemRecord,
  ServiceCategory,
  ServiceRecord,
  SiteSettingsMap,
} from '../types/domain.js';
import type { StorageProvider } from './storageProvider.js';

interface RawServiceRow {
  id: number;
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  price_cop: number | null;
  show_price: number;
  price_label: string;
  duration_hint: string;
  deliverables_json: string;
  sort_order: number;
  active: number;
  updated_at: string;
}

interface RawPortfolioRow {
  id: number;
  title: string;
  caption: string;
  category: string;
  media_type: 'image' | 'video';
  file_url: string;
  poster_url: string | null;
  aspect_ratio: string;
  original_bytes: number;
  optimized_bytes: number;
  duration_seconds: number | null;
  featured: number;
  published: number;
  sort_order: number;
  project_group: string | null;
  client_name: string | null;
  package_bundle: string | null;
  marketing_summary: string | null;
  created_at: string;
}

const INTERNAL_SETTING_KEYS = new Set([
  'initial_seed_v1',
  'starter_packages_v2',
  'starter_packages_v3',
]);

function mapService(row: RawServiceRow): ServiceRecord {
  let deliverables: string[] = [];
  try {
    const parsed = JSON.parse(row.deliverables_json);
    if (Array.isArray(parsed)) deliverables = parsed.map(String);
  } catch {
    deliverables = [];
  }

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category as ServiceCategory,
    summary: row.summary,
    description: row.description,
    priceCop: row.show_price === 1 ? row.price_cop : null,
    showPrice: row.show_price === 1,
    priceLabel: row.price_label,
    durationHint: row.duration_hint,
    deliverables,
    sortOrder: row.sort_order,
    active: row.active === 1,
    updatedAt: row.updated_at,
  };
}

function mapAdminService(row: RawServiceRow): ServiceRecord {
  const mapped = mapService(row);
  return { ...mapped, priceCop: row.price_cop };
}

function mapPortfolio(row: RawPortfolioRow): PortfolioItemRecord {
  return {
    id: row.id,
    title: row.title,
    caption: row.caption,
    category: row.category as ServiceCategory,
    mediaType: row.media_type,
    fileUrl: row.file_url,
    posterUrl: row.poster_url,
    aspectRatio: row.aspect_ratio,
    originalBytes: row.original_bytes,
    optimizedBytes: row.optimized_bytes,
    durationSeconds: row.duration_seconds,
    featured: row.featured === 1,
    published: row.published === 1,
    sortOrder: row.sort_order,
    projectGroup: row.project_group ?? null,
    clientName: row.client_name ?? null,
    packageBundle: row.package_bundle ?? null,
    marketingSummary: row.marketing_summary ?? null,
    createdAt: row.created_at,
  };
}

export function listPublicServices(db: DatabaseSync): ServiceRecord[] {
  const rows = db
    .prepare('SELECT * FROM services WHERE active = 1 ORDER BY sort_order ASC, id ASC')
    .all() as unknown as RawServiceRow[];
  return rows.map(mapService);
}

export function listAdminServices(db: DatabaseSync): ServiceRecord[] {
  const rows = db
    .prepare('SELECT * FROM services ORDER BY sort_order ASC, id ASC')
    .all() as unknown as RawServiceRow[];
  return rows.map(mapAdminService);
}

export function updateServiceById(
  db: DatabaseSync,
  id: number,
  patch: Partial<{
    name: string;
    summary: string;
    description: string;
    priceCop: number | null;
    showPrice: boolean;
    priceLabel: string;
    durationHint: string;
    deliverables: string[];
    active: boolean;
  }>,
): ServiceRecord | null {
  const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(id) as
    | unknown
    | RawServiceRow
    | undefined;
  const typedExisting = existing as RawServiceRow | undefined;
  if (!typedExisting) return null;

  db.prepare(`
    UPDATE services SET
      name = ?, summary = ?, description = ?, price_cop = ?, show_price = ?,
      price_label = ?, duration_hint = ?, deliverables_json = ?, active = ?,
      updated_at = datetime('now')
    WHERE id = ?
  `).run(
    patch.name ?? typedExisting.name,
    patch.summary ?? typedExisting.summary,
    patch.description ?? typedExisting.description,
    patch.priceCop !== undefined ? patch.priceCop : typedExisting.price_cop,
    patch.showPrice !== undefined ? (patch.showPrice ? 1 : 0) : typedExisting.show_price,
    patch.priceLabel ?? typedExisting.price_label,
    patch.durationHint ?? typedExisting.duration_hint,
    patch.deliverables ? JSON.stringify(patch.deliverables) : typedExisting.deliverables_json,
    patch.active !== undefined ? (patch.active ? 1 : 0) : typedExisting.active,
    id,
  );

  const updated = db
    .prepare('SELECT * FROM services WHERE id = ?')
    .get(id) as unknown as RawServiceRow;
  return mapAdminService(updated);
}

export function createService(
  db: DatabaseSync,
  input: {
    name: string;
    category: ServiceCategory;
    summary: string;
    description: string;
    priceCop: number | null;
    showPrice: boolean;
    priceLabel: string;
    durationHint: string;
    deliverables: string[];
  },
): ServiceRecord {
  const baseSlug =
    input.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'servicio';

  let slug = baseSlug;
  let suffix = 2;
  while (db.prepare('SELECT id FROM services WHERE slug = ?').get(slug)) {
    slug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const maxSortRow = db
    .prepare('SELECT COALESCE(MAX(sort_order), 0) AS max_order FROM services')
    .get() as { max_order: number };

  const res = db
    .prepare(`
      INSERT INTO services (
        slug, name, category, summary, description, price_cop, show_price,
        price_label, duration_hint, deliverables_json, sort_order, active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `)
    .run(
      slug,
      input.name,
      input.category,
      input.summary,
      input.description || input.summary,
      input.priceCop,
      input.showPrice ? 1 : 0,
      input.priceLabel,
      input.durationHint,
      JSON.stringify(input.deliverables),
      (maxSortRow?.max_order ?? 0) + 1,
    );

  const created = db
    .prepare('SELECT * FROM services WHERE id = ?')
    .get(Number(res.lastInsertRowid)) as unknown as RawServiceRow;
  return mapAdminService(created);
}

export function deleteServiceById(db: DatabaseSync, id: number): boolean {
  const existing = db.prepare('SELECT id FROM services WHERE id = ?').get(id);
  if (!existing) return false;
  db.prepare('DELETE FROM services WHERE id = ?').run(id);
  return true;
}

export function listPortfolioItems(
  db: DatabaseSync,
  options: { includeHidden?: boolean; category?: string } = {},
): PortfolioItemRecord[] {
  const filters: string[] = [];
  const params: string[] = [];
  if (!options.includeHidden) filters.push('published = 1');
  if (options.category && options.category !== 'all') {
    filters.push('category = ?');
    params.push(options.category);
  }
  const where = filters.length > 0 ? `WHERE ${filters.join(' AND ')}` : '';
  const rows = db
    .prepare(
      `SELECT * FROM portfolio_items ${where} ORDER BY featured DESC, sort_order ASC, id DESC`,
    )
    .all(...params) as unknown as RawPortfolioRow[];
  return rows.map(mapPortfolio);
}

export function insertPortfolioItem(
  db: DatabaseSync,
  input: {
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
    projectGroup?: string | null;
    clientName?: string | null;
    packageBundle?: string | null;
    marketingSummary?: string | null;
  },
): PortfolioItemRecord {
  const res = db
    .prepare(`
      INSERT INTO portfolio_items (
        title, caption, category, media_type, file_url, poster_url,
        aspect_ratio, original_bytes, optimized_bytes, duration_seconds,
        featured, published, project_group, client_name, package_bundle,
        marketing_summary, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
    `)
    .run(
      input.title,
      input.caption,
      input.category,
      input.mediaType,
      input.fileUrl,
      input.posterUrl,
      input.aspectRatio,
      input.originalBytes,
      input.optimizedBytes,
      input.durationSeconds,
      input.featured ? 1 : 0,
      input.published ? 1 : 0,
      input.projectGroup ?? null,
      input.clientName ?? null,
      input.packageBundle ?? null,
      input.marketingSummary ?? null,
    );

  const row = db
    .prepare('SELECT * FROM portfolio_items WHERE id = ?')
    .get(Number(res.lastInsertRowid)) as unknown as RawPortfolioRow;
  return mapPortfolio(row);
}

export function updatePortfolioItemById(
  db: DatabaseSync,
  id: number,
  patch: Partial<{
    title: string;
    caption: string;
    category: ServiceCategory;
    projectGroup: string | null;
    clientName: string | null;
    packageBundle: string | null;
    marketingSummary: string | null;
    featured: boolean;
    published: boolean;
  }>,
): PortfolioItemRecord | null {
  const existing = db
    .prepare('SELECT * FROM portfolio_items WHERE id = ?')
    .get(id) as unknown as RawPortfolioRow | undefined;
  if (!existing) return null;

  db.prepare(`
    UPDATE portfolio_items
    SET title = ?, caption = ?, category = ?, featured = ?, published = ?,
        project_group = ?, client_name = ?, package_bundle = ?, marketing_summary = ?
    WHERE id = ?
  `).run(
    patch.title ?? existing.title,
    patch.caption ?? existing.caption,
    patch.category ?? existing.category,
    patch.featured !== undefined ? (patch.featured ? 1 : 0) : existing.featured,
    patch.published !== undefined ? (patch.published ? 1 : 0) : existing.published,
    patch.projectGroup !== undefined ? patch.projectGroup : existing.project_group,
    patch.clientName !== undefined ? patch.clientName : existing.client_name,
    patch.packageBundle !== undefined ? patch.packageBundle : existing.package_bundle,
    patch.marketingSummary !== undefined ? patch.marketingSummary : existing.marketing_summary,
    id,
  );

  const row = db
    .prepare('SELECT * FROM portfolio_items WHERE id = ?')
    .get(id) as unknown as RawPortfolioRow;
  return mapPortfolio(row);
}

export async function deletePortfolioItemById(
  db: DatabaseSync,
  storage: StorageProvider,
  id: number,
): Promise<boolean> {
  const existing = db
    .prepare('SELECT file_url, poster_url FROM portfolio_items WHERE id = ?')
    .get(id) as { file_url: string; poster_url: string | null } | undefined;
  if (!existing) return false;

  db.prepare('DELETE FROM portfolio_items WHERE id = ?').run(id);
  await storage.deleteByPublicUrl(existing.file_url);
  await storage.deleteByPublicUrl(existing.poster_url);
  return true;
}

export function getPublicSiteSettings(db: DatabaseSync): SiteSettingsMap {
  const rows = db.prepare('SELECT key, value FROM site_settings').all() as Array<{
    key: string;
    value: string;
  }>;
  const result: SiteSettingsMap = {};
  for (const row of rows) {
    if (!INTERNAL_SETTING_KEYS.has(row.key)) {
      result[row.key] = row.value;
    }
  }
  return result;
}

export function updateSiteSettings(
  db: DatabaseSync,
  updates: Record<string, string>,
): SiteSettingsMap {
  const upsert = db.prepare(`
    INSERT INTO site_settings (key, value, updated_at)
    VALUES (?, ?, datetime('now'))
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
  `);
  for (const [key, value] of Object.entries(updates)) {
    if (!INTERNAL_SETTING_KEYS.has(key)) {
      upsert.run(key, value);
    }
  }
  return getPublicSiteSettings(db);
}
