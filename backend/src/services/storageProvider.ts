import fs from 'node:fs/promises';
import path from 'node:path';

export interface StoredMediaFile {
  publicUrl: string;
  relativePath: string;
  bytes: number;
}

export interface StorageProvider {
  saveFromTemp(
    tempFilePath: string,
    folder: 'images' | 'videos' | 'posters',
    targetFilename: string,
  ): Promise<StoredMediaFile>;
  deleteByPublicUrl(publicUrl: string | null | undefined): Promise<void>;
  moveToTrashByPublicUrl(publicUrl: string | null | undefined): Promise<void>;
  restoreFromTrashByPublicUrl(publicUrl: string | null | undefined): Promise<void>;
  purgeTrashByPublicUrl(publicUrl: string | null | undefined): Promise<void>;
}

async function moveFileSafe(src: string, dest: string): Promise<void> {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  try {
    await fs.rename(src, dest);
  } catch {
    await fs.copyFile(src, dest);
    await fs.unlink(src).catch(() => undefined);
  }
}

export class LocalDiskStorage implements StorageProvider {
  private readonly rootDir: string;
  private readonly trashDir: string;

  constructor(uploadsDir: string) {
    this.rootDir = path.resolve(uploadsDir);
    this.trashDir = path.join(path.dirname(this.rootDir), 'uploads-trash');
  }

  async ensureReady(): Promise<void> {
    await Promise.all([
      fs.mkdir(path.join(this.rootDir, 'images'), { recursive: true }),
      fs.mkdir(path.join(this.rootDir, 'videos'), { recursive: true }),
      fs.mkdir(path.join(this.rootDir, 'posters'), { recursive: true }),
      fs.mkdir(path.join(this.rootDir, 'tmp'), { recursive: true }),
      fs.mkdir(this.trashDir, { recursive: true }),
    ]);
  }

  private resolveSafePair(publicUrl: string | null | undefined): {
    activePath: string;
    trashPath: string;
  } | null {
    if (!publicUrl || !publicUrl.startsWith('/uploads/')) return null;
    const rel = publicUrl.slice('/uploads/'.length);
    const activePath = path.resolve(this.rootDir, rel);
    const trashPath = path.resolve(this.trashDir, rel);
    if (!activePath.startsWith(this.rootDir + path.sep)) return null;
    if (!trashPath.startsWith(this.trashDir + path.sep)) return null;
    return { activePath, trashPath };
  }

  async saveFromTemp(
    tempFilePath: string,
    folder: 'images' | 'videos' | 'posters',
    targetFilename: string,
  ): Promise<StoredMediaFile> {
    await this.ensureReady();
    const safeName = path.basename(targetFilename).replace(/[^a-zA-Z0-9._-]/g, '_');
    const relativePath = `${folder}/${safeName}`;
    const destination = path.join(this.rootDir, relativePath);
    await moveFileSafe(tempFilePath, destination);

    const stat = await fs.stat(destination);
    return {
      publicUrl: `/uploads/${relativePath}`,
      relativePath,
      bytes: stat.size,
    };
  }

  async deleteByPublicUrl(publicUrl: string | null | undefined): Promise<void> {
    const pair = this.resolveSafePair(publicUrl);
    if (!pair) return;
    await fs.unlink(pair.activePath).catch(() => undefined);
  }

  async moveToTrashByPublicUrl(publicUrl: string | null | undefined): Promise<void> {
    const pair = this.resolveSafePair(publicUrl);
    if (!pair) return;
    const exists = await fs.stat(pair.activePath).then(() => true, () => false);
    if (exists) {
      await moveFileSafe(pair.activePath, pair.trashPath);
    }
  }

  async restoreFromTrashByPublicUrl(publicUrl: string | null | undefined): Promise<void> {
    const pair = this.resolveSafePair(publicUrl);
    if (!pair) return;
    const exists = await fs.stat(pair.trashPath).then(() => true, () => false);
    if (exists) {
      await moveFileSafe(pair.trashPath, pair.activePath);
    }
  }

  async purgeTrashByPublicUrl(publicUrl: string | null | undefined): Promise<void> {
    const pair = this.resolveSafePair(publicUrl);
    if (!pair) return;
    await Promise.all([
      fs.unlink(pair.trashPath).catch(() => undefined),
      fs.unlink(pair.activePath).catch(() => undefined),
    ]);
  }
}
