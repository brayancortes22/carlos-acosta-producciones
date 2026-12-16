import type { RequestHandler } from 'express';
import { Router } from 'express';
import type { Multer } from 'multer';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import type { StorageProvider } from '../services/storageProvider.js';
import { createCmsOperationsRouter } from './cmsOperationsRoutes.js';
import { createCmsPortfolioRouter } from './cmsPortfolioRoutes.js';
import { createCmsPortfolioTrashRouter } from './cmsPortfolioTrashRoutes.js';
import { createCmsServicesRouter } from './cmsServicesRoutes.js';

export function createCmsRouter(options: {
  db: DatabaseSync;
  config: AppConfig;
  storage: StorageProvider;
  authGuard: RequestHandler;
  uploadLimiter: RequestHandler;
  uploader: Multer;
}): Router {
  const router = Router();
  router.use(options.authGuard);
  router.use(createCmsPortfolioTrashRouter({ db: options.db, storage: options.storage }));
  router.use(createCmsPortfolioRouter(options));
  router.use(createCmsServicesRouter(options.db));
  router.use(createCmsOperationsRouter({ db: options.db, config: options.config }));
  return router;
}
