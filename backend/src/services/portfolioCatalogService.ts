import type { DatabaseSync } from 'node:sqlite';
import type { PortfolioItemRecord, ServiceCategory } from '../types/domain.js';
import type { StorageProvider } from './storageProvider.js';

export interface RawPortfolioRow {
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
  deleted_at: string | null;
  created_at: string;
}

export function mapPortfolioRow(row: RawPortfolioRow): PortfolioItemRecord {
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
    deletedAt: row.deleted_at ?? null,
    createdAt: row.created_at,
  };
}

export function listPortfolioItems(
  db: DatabaseSync,
  options: { includeHidden?: boolean; category?: string } = {},
): PortfolioItemRecord[] {
  const filters: string[] = ['deleted_at IS NULL'];
  const params: string[] = [];
  if (!options.includeHidden) filters.push('published = 1');
  if (options.category && options.category !== 'all') {
    filters.push('category = ?');
    params.push(options.category);
  }
  const rows = db
    .prepare(
      `SELECT * FROM portfolio_items WHERE ${filters.join(' AND ')} ORDER BY featured DESC, sort_order ASC, id DESC`,
    )
    .all(...params) as unknown as RawPortfolioRow[];
  return rows.map(mapPortfolioRow);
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
  return mapPortfolioRow(row);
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
    .prepare('SELECT * FROM portfolio_items WHERE id = ? AND deleted_at IS NULL')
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
  return mapPortfolioRow(row);
}

export async function deletePortfolioItemById(
  db: DatabaseSync,
  storage: StorageProvider,
  id: number,
): Promise<boolean> {
  const existing = db
    .prepare('SELECT file_url, poster_url FROM portfolio_items WHERE id = ? AND deleted_at IS NULL')
    .get(id) as { file_url: string; poster_url: string | null } | undefined;
  if (!existing) return false;

  db.prepare("UPDATE portfolio_items SET deleted_at = datetime('now'), published = 0 WHERE id = ?").run(id);
  await storage.moveToTrashByPublicUrl(existing.file_url);
  await storage.moveToTrashByPublicUrl(existing.poster_url);
  return true;
}
