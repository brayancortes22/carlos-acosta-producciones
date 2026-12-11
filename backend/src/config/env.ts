import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
export const BACKEND_ROOT = path.resolve(currentDir, '../..');
export const WORKSPACE_ROOT = path.resolve(BACKEND_ROOT, '..');

const envCandidates = [
  path.join(WORKSPACE_ROOT, '.env'),
  path.join(BACKEND_ROOT, '.env'),
];

for (const candidate of envCandidates) {
  if (fs.existsSync(candidate)) {
    dotenv.config({ path: candidate, quiet: true });
    break;
  }
}

export interface AppConfig {
  nodeEnv: string;
  port: number;
  corsOrigins: string[];
  jwtSecret: string;
  adminEmail: string;
  adminInitialPassword: string;
  ffmpegPath: string;
  maxUploadBytes: number;
  dataDir: string;
  uploadsDir: string;
  frontendDistDir: string;
  cookieSecure: boolean;
}

function resolveStorageDir(rawValue: string | undefined, fallbackRelative: string): string {
  const chosen = rawValue && rawValue.trim() ? rawValue.trim() : fallbackRelative;
  return path.isAbsolute(chosen) ? chosen : path.resolve(BACKEND_ROOT, chosen);
}

export function loadConfig(overrides: Partial<AppConfig> = {}): AppConfig {
  const nodeEnv = overrides.nodeEnv ?? process.env.NODE_ENV ?? 'development';
  const rawOrigins = process.env.CORS_ORIGIN ?? 'http://localhost:5173';
  const corsOrigins = overrides.corsOrigins ?? rawOrigins.split(',').map((s) => s.trim()).filter(Boolean);
  const maxUploadMb = Number(process.env.MAX_UPLOAD_MB ?? 350);

  return {
    nodeEnv,
    port: overrides.port ?? Number(process.env.PORT ?? 4000),
    corsOrigins,
    jwtSecret:
      overrides.jwtSecret ??
      process.env.JWT_SECRET ??
      'ca-dev-secret-change-in-production-32chars-min',
    adminEmail:
      overrides.adminEmail ??
      process.env.ADMIN_EMAIL ??
      'acostamedinacarloseduardo@gmail.com',
    adminInitialPassword:
      overrides.adminInitialPassword ??
      process.env.ADMIN_INITIAL_PASSWORD ??
      'CarlosAcosta2026!',
    ffmpegPath: overrides.ffmpegPath ?? process.env.FFMPEG_PATH ?? 'ffmpeg',
    maxUploadBytes: overrides.maxUploadBytes ?? Math.max(10, maxUploadMb) * 1024 * 1024,
    dataDir: overrides.dataDir ?? resolveStorageDir(process.env.DATA_DIR, './data'),
    uploadsDir: overrides.uploadsDir ?? resolveStorageDir(process.env.UPLOADS_DIR, './uploads'),
    frontendDistDir:
      overrides.frontendDistDir ?? path.resolve(WORKSPACE_ROOT, 'frontend', 'dist'),
    cookieSecure: overrides.cookieSecure ?? nodeEnv === 'production',
  };
}
