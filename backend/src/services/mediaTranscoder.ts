import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';
import sharp from 'sharp';
import type { StorageProvider } from './storageProvider.js';
import type { MediaKind } from '../types/domain.js';

const execFileAsync = promisify(execFile);

export interface TranscodedAssetResult {
  mediaType: MediaKind;
  fileUrl: string;
  posterUrl: string | null;
  aspectRatio: string;
  originalBytes: number;
  optimizedBytes: number;
  durationSeconds: number | null;
}

function classifyAspectRatio(width?: number, height?: number): string {
  if (!width || !height || height <= 0) return '16:9';
  const ratio = width / height;
  if (ratio > 1.55) return '16:9';
  if (ratio > 1.15) return '4:3';
  if (ratio >= 0.85) return '1:1';
  return '9:16';
}

async function safeUnlink(targetPath: string | null): Promise<void> {
  if (!targetPath) return;
  await fs.unlink(targetPath).catch(() => undefined);
}

async function processImageToWebp(
  rawPath: string,
  tempDir: string,
  originalBytes: number,
  storage: StorageProvider,
): Promise<TranscodedAssetResult> {
  const token = crypto.randomUUID().slice(0, 12);
  const outPath = path.join(tempDir, `opt-${token}.webp`);

  try {
    const info = await sharp(rawPath)
      .rotate()
      .resize({
        width: 1600,
        height: 1600,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 5 })
      .toFile(outPath);

    const saved = await storage.saveFromTemp(outPath, 'images', `${token}.webp`);
    return {
      mediaType: 'image',
      fileUrl: saved.publicUrl,
      posterUrl: null,
      aspectRatio: classifyAspectRatio(info.width, info.height),
      originalBytes,
      optimizedBytes: saved.bytes,
      durationSeconds: null,
    };
  } finally {
    await safeUnlink(outPath);
  }
}

async function processVideoToMp4(
  rawPath: string,
  tempDir: string,
  originalBytes: number,
  ffmpegPath: string,
  storage: StorageProvider,
): Promise<TranscodedAssetResult> {
  const token = crypto.randomUUID().slice(0, 12);
  const outMp4 = path.join(tempDir, `opt-${token}.mp4`);
  const rawFrame = path.join(tempDir, `frame-${token}.png`);
  const outPoster = path.join(tempDir, `poster-${token}.webp`);

  try {
    await execFileAsync(
      ffmpegPath,
      [
        '-y',
        '-i',
        rawPath,
        '-vf',
        "scale='min(1920,iw)':-2",
        '-c:v',
        'libx264',
        '-preset',
        'fast',
        '-crf',
        '24',
        '-pix_fmt',
        'yuv420p',
        '-movflags',
        '+faststart',
        '-c:a',
        'aac',
        '-b:a',
        '128k',
        '-ac',
        '2',
        outMp4,
      ],
      { timeout: 180_000, windowsHide: true },
    );

    await execFileAsync(
      ffmpegPath,
      ['-y', '-ss', '00:00:00.200', '-i', outMp4, '-vframes', '1', rawFrame],
      { timeout: 25_000, windowsHide: true },
    ).catch(async () => {
      await execFileAsync(
        ffmpegPath,
        ['-y', '-i', outMp4, '-vframes', '1', rawFrame],
        { timeout: 25_000, windowsHide: true },
      );
    });

    let aspectRatio = '16:9';
    let posterUrl: string | null = null;
    try {
      const posterInfo = await sharp(rawFrame)
        .resize({ width: 1280, height: 1280, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(outPoster);
      aspectRatio = classifyAspectRatio(posterInfo.width, posterInfo.height);
      const savedPoster = await storage.saveFromTemp(outPoster, 'posters', `${token}.webp`);
      posterUrl = savedPoster.publicUrl;
    } catch {
      posterUrl = null;
    }

    const savedVideo = await storage.saveFromTemp(outMp4, 'videos', `${token}.mp4`);
    return {
      mediaType: 'video',
      fileUrl: savedVideo.publicUrl,
      posterUrl,
      aspectRatio,
      originalBytes,
      optimizedBytes: savedVideo.bytes,
      durationSeconds: null,
    };
  } finally {
    await Promise.all([safeUnlink(outMp4), safeUnlink(rawFrame), safeUnlink(outPoster)]);
  }
}

export async function transcodeUploadedMedia(options: {
  rawPath: string;
  mimeType: string;
  originalBytes: number;
  uploadsDir: string;
  ffmpegPath: string;
  storage: StorageProvider;
}): Promise<TranscodedAssetResult> {
  const tempDir = path.join(path.resolve(options.uploadsDir), 'tmp');
  await fs.mkdir(tempDir, { recursive: true });

  try {
    if (options.mimeType.startsWith('image/')) {
      return await processImageToWebp(
        options.rawPath,
        tempDir,
        options.originalBytes,
        options.storage,
      );
    }

    if (options.mimeType.startsWith('video/')) {
      return await processVideoToMp4(
        options.rawPath,
        tempDir,
        options.originalBytes,
        options.ffmpegPath,
        options.storage,
      );
    }

    throw new Error('Tipo de archivo no soportado para transcodificación.');
  } finally {
    await safeUnlink(options.rawPath);
  }
}
