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
}

export class LocalDiskStorage implements StorageProvider {
  private readonly rootDir: string;

  constructor(uploadsDir: string) {
    this.rootDir = path.resolve(uploadsDir);
  }

  async ensureReady(): Promise<void> {
    await Promise.all([
      fs.mkdir(path.join(this.rootDir, 'images'), { recursive: true }),
      fs.mkdir(path.join(this.rootDir, 'videos'), { recursive: true }),
      fs.mkdir(path.join(this.rootDir, 'posters'), { recursive: true }),
      fs.mkdir(path.join(this.rootDir, 'tmp'), { recursive: true }),
    ]);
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

    try {
      await fs.rename(tempFilePath, destination);
    } catch {
      await fs.copyFile(tempFilePath, destination);
      await fs.unlink(tempFilePath).catch(() => undefined);
    }

    const stat = await fs.stat(destination);
    return {
      publicUrl: `/uploads/${relativePath}`,
      relativePath,
      bytes: stat.size,
    };
  }

  async deleteByPublicUrl(publicUrl: string | null | undefined): Promise<void> {
    if (!publicUrl || !publicUrl.startsWith('/uploads/')) return;
    const rel = publicUrl.slice('/uploads/'.length);
    const resolved = path.resolve(this.rootDir, rel);
    if (!resolved.startsWith(this.rootDir + path.sep)) return;
    await fs.unlink(resolved).catch(() => undefined);
  }
}
