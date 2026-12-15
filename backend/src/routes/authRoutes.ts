import type { RequestHandler } from 'express';
import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import { recordAudit } from '../services/auditService.js';
import {
  AUTH_COOKIE_NAME,
  authenticateUser,
  extractRequestToken,
  signSessionToken,
  verifySessionToken,
} from '../services/authService.js';
import { loginSchema } from '../validators/schemas.js';

export function createAuthRouter(options: {
  db: DatabaseSync;
  config: AppConfig;
  authGuard: RequestHandler;
  authLimiter: RequestHandler;
}): Router {
  const router = Router();

  router.post('/login', options.authLimiter, async (req, res) => {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Credenciales inválidas.' });
      return;
    }

    const session = authenticateUser(options.db, parsed.data.email, parsed.data.password);
    const ipAddress = extractClientIp(req);

    if (!session) {
      recordAudit(options.db, {
        actor: parsed.data.email.toLowerCase(),
        action: 'auth.login_failed',
        targetType: 'user',
        ipAddress,
      });
      res.status(401).json({ error: 'Correo o contraseña incorrectos.' });
      return;
    }

    const token = await signSessionToken(session, options.config.jwtSecret);
    res.cookie(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: options.config.cookieSameSite,
      secure: options.config.cookieSecure,
      path: '/',
      maxAge: 12 * 60 * 60 * 1000,
    });

    recordAudit(options.db, {
      actor: session.email,
      action: 'auth.login_success',
      targetType: 'user',
      targetId: session.userId,
      ipAddress,
    });

    res.json({ user: session, token });
  });

  router.get('/me', async (req: AuthenticatedRequest, res) => {
    const rawToken = extractRequestToken(req);
    if (!rawToken) {
      res.json({ authenticated: false, user: null });
      return;
    }
    const session = await verifySessionToken(rawToken, options.config.jwtSecret);
    res.json({ authenticated: Boolean(session), user: session });
  });

  router.post('/logout', (_req, res) => {
    res.clearCookie(AUTH_COOKIE_NAME, {
      httpOnly: true,
      sameSite: options.config.cookieSameSite,
      secure: options.config.cookieSecure,
      path: '/',
    });
    res.json({ ok: true });
  });

  return router;
}
