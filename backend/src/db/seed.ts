import crypto from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import {
  DEFAULT_SERVICES,
  DEFAULT_SETTINGS,
  STARTER_PORTFOLIO,
} from './seedDefaults.js';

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

export function seedDatabase(db: DatabaseSync, config: AppConfig): void {
  const existingAdmin = db
    .prepare('SELECT id FROM users WHERE email = ?')
    .get(config.adminEmail.toLowerCase()) as { id: number } | undefined;

  if (!existingAdmin) {
    db.prepare(`
      INSERT INTO users (email, password_hash, role, full_name)
      VALUES (?, ?, 'admin', ?)
    `).run(
      config.adminEmail.toLowerCase(),
      hashPassword(config.adminInitialPassword),
      'Carlos Eduardo Acosta',
    );
  }

  const insertSetting = db.prepare('INSERT OR IGNORE INTO site_settings (key, value) VALUES (?, ?)');
  for (const [key, value] of DEFAULT_SETTINGS) {
    insertSetting.run(key, value);
  }

  const seedFlag = db
    .prepare("SELECT value FROM site_settings WHERE key = 'initial_seed_v1'")
    .get() as { value: string } | undefined;

  const insertPortfolioStmt = db.prepare(`
    INSERT INTO portfolio_items (
      title, caption, category, media_type, file_url, poster_url,
      aspect_ratio, featured, published, sort_order,
      project_group, client_name, package_bundle, marketing_summary
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?)
  `);

  const runStarterPortfolioInsert = () => {
    for (const item of STARTER_PORTFOLIO) {
      insertPortfolioStmt.run(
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

    const countRow = db
      .prepare('SELECT COUNT(*) AS count FROM portfolio_items')
      .get() as { count: number };
    if (countRow.count === 0) {
      runStarterPortfolioInsert();
    }

    db.prepare(
      "INSERT OR REPLACE INTO site_settings (key, value) VALUES ('initial_seed_v1', '1')",
    ).run();
  }

  const pkgFlag = db
    .prepare("SELECT value FROM site_settings WHERE key = 'starter_packages_v4'")
    .get() as { value: string } | undefined;

  if (pkgFlag?.value !== '1') {
    const existingRows = db
      .prepare('SELECT id, file_url FROM portfolio_items')
      .all() as Array<{ id: number; file_url: string }>;

    const onlyStarterAssets =
      existingRows.length > 0 &&
      existingRows.every((r) => !r.file_url.startsWith('/uploads/'));

    if (onlyStarterAssets) {
      db.prepare('DELETE FROM portfolio_items').run();
      runStarterPortfolioInsert();
    }
    db.prepare(
      "INSERT OR REPLACE INTO site_settings (key, value) VALUES ('starter_packages_v4', '1')",
    ).run();
  }
}
