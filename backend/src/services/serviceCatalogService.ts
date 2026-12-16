import type { DatabaseSync } from 'node:sqlite';
import type { ServiceCategory, ServiceRecord } from '../types/domain.js';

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
  return { ...mapService(row), priceCop: row.price_cop };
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
  const typedExisting = db
    .prepare('SELECT * FROM services WHERE id = ?')
    .get(id) as unknown as RawServiceRow | undefined;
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
