import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';

export interface StorageStats {
  dbBytes: number;
  uploadsBytes: number;
  totalBytes: number;
  quotaMb: number;
  maxUploadMb: number;
  portfolioCount: number;
  trashCount: number;
}

async function computeDirBytes(dirPath: string): Promise<number> {
  let total = 0;
  const entries = await fs.readdir(dirPath, { withFileTypes: true }).catch(() => []);
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      total += await computeDirBytes(full);
    } else if (entry.isFile()) {
      const stat = await fs.stat(full).catch(() => null);
      if (stat) total += stat.size;
    }
  }
  return total;
}

export async function computeStorageStats(
  db: DatabaseSync,
  config: AppConfig,
): Promise<StorageStats> {
  const [dbBytes, uploadsBytes, trashBytes] = await Promise.all([
    computeDirBytes(config.dataDir),
    computeDirBytes(config.uploadsDir),
    computeDirBytes(path.join(path.dirname(config.uploadsDir), 'uploads-trash')),
  ]);

  const counts = db
    .prepare(
      `SELECT
         SUM(CASE WHEN deleted_at IS NULL THEN 1 ELSE 0 END) AS active_count,
         SUM(CASE WHEN deleted_at IS NOT NULL THEN 1 ELSE 0 END) AS trash_count
       FROM portfolio_items`,
    )
    .get() as { active_count: number | null; trash_count: number | null };

  return {
    dbBytes,
    uploadsBytes: uploadsBytes + trashBytes,
    totalBytes: dbBytes + uploadsBytes + trashBytes,
    quotaMb: config.volumeQuotaMb,
    maxUploadMb: Math.round(config.maxUploadBytes / (1024 * 1024)),
    portfolioCount: counts.active_count ?? 0,
    trashCount: counts.trash_count ?? 0,
  };
}

const CRC32_TABLE = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return c >>> 0;
});

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc = (CRC32_TABLE[(crc ^ buf[i]!) & 0xff]! ^ (crc >>> 8)) >>> 0;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function buildZipBuffer(entries: Array<{ name: string; data: Buffer }>): Buffer {
  const localChunks: Buffer[] = [];
  const centralChunks: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name.replace(/\\/g, '/'), 'utf8');
    const compressed = zlib.deflateRawSync(entry.data, { level: 6 });
    const checksum = crc32(entry.data);

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(checksum, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(entry.data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(checksum, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(entry.data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    localChunks.push(local, compressed);
    centralChunks.push(central);
    offset += local.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDir, eocd]);
}

async function collectFiles(dirPath: string, prefix: string): Promise<Array<{ name: string; data: Buffer }>> {
  const out: Array<{ name: string; data: Buffer }> = [];
  const list = await fs.readdir(dirPath, { withFileTypes: true }).catch(() => []);
  for (const item of list) {
    if (item.name === 'tmp') continue;
    const full = path.join(dirPath, item.name);
    const rel = `${prefix}/${item.name}`;
    if (item.isDirectory()) {
      out.push(...(await collectFiles(full, rel)));
    } else if (item.isFile()) {
      const data = await fs.readFile(full).catch(() => null);
      if (data) out.push({ name: rel, data });
    }
  }
  return out;
}

/** Genera respaldo completo ZIP en memoria con SQLite consistente + uploads. */
export async function buildStudioBackupZip(
  db: DatabaseSync,
  config: AppConfig,
): Promise<Buffer> {
  const snapshotPath = path.join(config.uploadsDir, 'tmp', `backup-${Date.now()}.db`);
  await fs.mkdir(path.dirname(snapshotPath), { recursive: true });
  const escaped = snapshotPath.replace(/'/g, "''");
  db.exec(`VACUUM INTO '${escaped}';`);

  const dbBuffer = await fs.readFile(snapshotPath);
  await fs.unlink(snapshotPath).catch(() => undefined);

  const uploadEntries = await collectFiles(config.uploadsDir, 'uploads');
  const manifest = Buffer.from(
    JSON.stringify({
      createdAt: new Date().toISOString(),
      service: 'carlos-acosta-producciones',
      fileCount: uploadEntries.length + 1,
    }),
    'utf8',
  );

  return buildZipBuffer([
    { name: 'manifest.json', data: manifest },
    { name: 'data/studio.db', data: dbBuffer },
    ...uploadEntries,
  ]);
}
