import fs from 'node:fs';
import path from 'node:path';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import multer from 'multer';
import type { DatabaseSync } from 'node:sqlite';
import { loadConfig, type AppConfig } from './config/env.js';
import { openDatabase } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import { createAuthGuard } from './middleware/authGuard.js';
import { createRateLimiters, scannerFilter } from './middleware/securityWaf.js';
import { createUploadMiddleware } from './middleware/uploadMiddleware.js';
import { createAuthRouter } from './routes/authRoutes.js';
import { createCmsRouter } from './routes/cmsRoutes.js';
import { createPublicRouter } from './routes/publicRoutes.js';
import { LocalDiskStorage } from './services/storageProvider.js';

export interface StudioAppHandle {
  app: express.Express;
  db: DatabaseSync;
  config: AppConfig;
  close: () => void;
}

export function createStudioApp(overrides: Partial<AppConfig> = {}): StudioAppHandle {
  const config = loadConfig(overrides);
  const db = openDatabase(config.dataDir);
  seedDatabase(db, config);

  const storage = new LocalDiskStorage(config.uploadsDir);
  fs.mkdirSync(config.uploadsDir, { recursive: true });

  const app = express();
  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: false,
    }),
  );
  app.use(
    cors({
      origin: config.corsOrigins,
      credentials: true,
    }),
  );
  app.use(cookieParser());
  app.use(express.json({ limit: '1mb' }));
  app.use(scannerFilter);

  const limiters = createRateLimiters(config.nodeEnv === 'test');
  const authGuard = createAuthGuard(config.jwtSecret);
  const uploader = createUploadMiddleware(config.uploadsDir, config.maxUploadBytes);

  app.use(
    '/api/auth',
    createAuthRouter({
      db,
      config,
      authGuard,
      authLimiter: limiters.authLimiter,
    }),
  );

  app.use(
    '/api/cms',
    createCmsRouter({
      db,
      config,
      storage,
      authGuard,
      uploadLimiter: limiters.uploadLimiter,
      uploader,
    }),
  );

  app.use(
    '/api',
    createPublicRouter({
      db,
      bookingLimiter: limiters.bookingLimiter,
    }),
  );

  app.use(
    '/uploads',
    express.static(config.uploadsDir, {
      maxAge: '7d',
      index: false,
      dotfiles: 'deny',
    }),
  );

  const indexHtmlPath = path.join(config.frontendDistDir, 'index.html');
  if (fs.existsSync(indexHtmlPath)) {
    const distRoot = path.resolve(config.frontendDistDir);
    app.use(express.static(config.frontendDistDir, { index: false }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
        next();
        return;
      }
      const cleanRel = req.path.replace(/^\/+|\/+$/g, '');
      const routeHtml = cleanRel
        ? path.resolve(distRoot, cleanRel, 'index.html')
        : indexHtmlPath;
      const targetHtml =
        routeHtml.startsWith(distRoot + path.sep) && fs.existsSync(routeHtml)
          ? routeHtml
          : indexHtmlPath;
      res.sendFile(targetHtml);
    });
  }

  app.use((req, res) => {
    res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.path}` });
  });

  app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    if (err instanceof multer.MulterError) {
      const status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      res.status(status).json({ error: `Error al cargar archivo: ${err.message}` });
      return;
    }
    if (err instanceof Error && err.message.includes('Formato no permitido')) {
      res.status(400).json({ error: err.message });
      return;
    }
    console.error('[Studio API Error]', err);
    res.status(500).json({ error: 'Error interno al procesar la solicitud.' });
  });

  return {
    app,
    db,
    config,
    close: () => {
      db.close();
    },
  };
}
