import type { DatabaseSync } from 'node:sqlite';
import type { PortfolioItemRecord } from '../types/domain.js';
import type { StorageProvider } from './storageProvider.js';
import { mapPortfolioRow, type RawPortfolioRow } from './portfolioCatalogService.js';

export function listTrashedPortfolioItems(db: DatabaseSync): PortfolioItemRecord[] {
  const rows = db
    .prepare('SELECT * FROM portfolio_items WHERE deleted_at IS NOT NULL ORDER BY deleted_at DESC')
    .all() as unknown as RawPortfolioRow[];
  return rows.map(mapPortfolioRow);
}

export async function restorePortfolioItemById(
  db: DatabaseSync,
  storage: StorageProvider,
  id: number,
): Promise<PortfolioItemRecord | null> {
  const existing = db
    .prepare('SELECT * FROM portfolio_items WHERE id = ? AND deleted_at IS NOT NULL')
    .get(id) as unknown as RawPortfolioRow | undefined;
  if (!existing) return null;

  await storage.restoreFromTrashByPublicUrl(existing.file_url);
  await storage.restoreFromTrashByPublicUrl(existing.poster_url);
  db.prepare('UPDATE portfolio_items SET deleted_at = NULL WHERE id = ?').run(id);

  const restored = db
    .prepare('SELECT * FROM portfolio_items WHERE id = ?')
    .get(id) as unknown as RawPortfolioRow;
  return mapPortfolioRow(restored);
}

export async function purgePortfolioItemById(
  db: DatabaseSync,
  storage: StorageProvider,
  id: number,
): Promise<boolean> {
  const existing = db
    .prepare('SELECT file_url, poster_url FROM portfolio_items WHERE id = ?')
    .get(id) as { file_url: string; poster_url: string | null } | undefined;
  if (!existing) return false;

  db.prepare('DELETE FROM portfolio_items WHERE id = ?').run(id);
  await storage.purgeTrashByPublicUrl(existing.file_url);
  await storage.purgeTrashByPublicUrl(existing.poster_url);
  return true;
}

export async function purgeExpiredTrashItems(
  db: DatabaseSync,
  storage: StorageProvider,
): Promise<number> {
  const expired = db
    .prepare("SELECT id FROM portfolio_items WHERE deleted_at IS NOT NULL AND deleted_at <= datetime('now', '-14 days')")
    .all() as Array<{ id: number }>;
  for (const row of expired) {
    await purgePortfolioItemById(db, storage, row.id);
  }
  return expired.length;
}
