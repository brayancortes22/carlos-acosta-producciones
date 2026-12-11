import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import multer from 'multer';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'video/mp4',
  'video/quicktime',
  'video/webm',
  'video/x-matroska',
]);

export function createUploadMiddleware(uploadsDir: string, maxUploadBytes: number) {
  const tempDir = path.join(path.resolve(uploadsDir), 'tmp');
  fs.mkdirSync(tempDir, { recursive: true });

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
      fs.mkdirSync(tempDir, { recursive: true });
      cb(null, tempDir);
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase().replace(/[^a-z0-9.]/g, '');
      cb(null, `raw-${crypto.randomUUID().slice(0, 12)}${ext || '.bin'}`);
    },
  });

  return multer({
    storage,
    limits: {
      fileSize: maxUploadBytes,
      files: 1,
    },
    fileFilter: (_req, file, cb) => {
      if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
        cb(null, true);
        return;
      }
      cb(new Error('Formato no permitido. Sube imágenes JPG/PNG/WebP/AVIF o video MP4/MOV/WebM.'));
    },
  });
}
