import type { DatabaseSync } from 'node:sqlite';
import type { SiteSettingsMap } from '../types/domain.js';

const INTERNAL_SETTING_KEYS = new Set([
  'initial_seed_v1',
  'starter_packages_v2',
  'starter_packages_v3',
  'starter_packages_v4',
]);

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
