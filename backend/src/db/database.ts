import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function openDatabase(dataDir: string): DatabaseSync {
  fs.mkdirSync(dataDir, { recursive: true });
  const dbPath = path.join(dataDir, 'studio.db');
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      full_name TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      summary TEXT NOT NULL,
      description TEXT NOT NULL,
      price_cop INTEGER,
      show_price INTEGER NOT NULL DEFAULT 1,
      price_label TEXT NOT NULL DEFAULT 'Desde',
      duration_hint TEXT NOT NULL DEFAULT '',
      deliverables_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS portfolio_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      caption TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL,
      media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
      file_url TEXT NOT NULL,
      poster_url TEXT,
      aspect_ratio TEXT NOT NULL DEFAULT '16:9',
      original_bytes INTEGER NOT NULL DEFAULT 0,
      optimized_bytes INTEGER NOT NULL DEFAULT 0,
      duration_seconds REAL,
      featured INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      project_group TEXT,
      client_name TEXT,
      package_bundle TEXT,
      marketing_summary TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      client_email TEXT NOT NULL,
      client_phone TEXT NOT NULL,
      company_name TEXT,
      service_slug TEXT NOT NULL,
      event_date TEXT NOT NULL,
      time_slot TEXT NOT NULL CHECK (time_slot IN ('manana', 'tarde', 'noche', 'jornada')),
      location_city TEXT NOT NULL,
      budget_range TEXT,
      notes TEXT,
      status TEXT NOT NULL DEFAULT 'pendiente' CHECK (status IN ('pendiente', 'confirmada', 'completada', 'cancelada')),
      consent_accepted_at TEXT NOT NULL,
      consent_ip TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_active_slot
      ON appointments (event_date, time_slot)
      WHERE status IN ('pendiente', 'confirmada');

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor TEXT NOT NULL,
      action TEXT NOT NULL,
      target_type TEXT NOT NULL,
      target_id TEXT,
      ip_address TEXT NOT NULL,
      meta_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  const existingCols = new Set(
    (
      db.prepare('PRAGMA table_info(portfolio_items)').all() as Array<{ name: string }>
    ).map((col) => col.name),
  );
  const optionalPortfolioCols: Array<[string, string]> = [
    ['project_group', 'TEXT'],
    ['client_name', 'TEXT'],
    ['package_bundle', 'TEXT'],
    ['marketing_summary', 'TEXT'],
    ['deleted_at', 'TEXT'],
  ];
  for (const [colName, colType] of optionalPortfolioCols) {
    if (!existingCols.has(colName)) {
      db.exec(`ALTER TABLE portfolio_items ADD COLUMN ${colName} ${colType};`);
    }
  }

  const existingUserCols = new Set(
    (
      db.prepare('PRAGMA table_info(users)').all() as Array<{ name: string }>
    ).map((col) => col.name),
  );
  const optionalUserCols: Array<[string, string]> = [
    ['failed_attempts', 'INTEGER NOT NULL DEFAULT 0'],
    ['locked_until', 'TEXT'],
  ];
  for (const [colName, colType] of optionalUserCols) {
    if (!existingUserCols.has(colName)) {
      db.exec(`ALTER TABLE users ADD COLUMN ${colName} ${colType};`);
    }
  }

  return db;
}
