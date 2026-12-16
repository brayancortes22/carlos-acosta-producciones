import type { RequestHandler } from 'express';
import { Router } from 'express';
import type { DatabaseSync } from 'node:sqlite';
import type { AppConfig } from '../config/env.js';
import type { AuthenticatedRequest } from '../middleware/authGuard.js';
import { extractClientIp } from '../middleware/securityWaf.js';
import { recordAudit } from '../services/auditService.js';
import {
  AccountLockedError,
  AUTH_COOKIE_NAME,
  authenticateUser,
  changeUserPassword,
  extractRequestToken,
  signSessionToken,
  verifySessionToken,
} from '../services/authService.js';
import { changePasswordSchema, loginSchema } from '../validators/schemas.js';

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

    const ipAddress = extractClientIp(req);
    let session = null;
    try {
      session = authenticateUser(options.db, parsed.data.email, parsed.data.password);
    } catch (err) {
      if (err instanceof AccountLockedError) {
        recordAudit(options.db, {
          actor: parsed.data.email.toLowerCase(),
          action: 'auth.login_locked',
          targetType: 'user',
          ipAddress,
        });
        res.status(423).json({ error: err.message });
        return;
      }
      throw err;
    }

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

  router.post('/change-password', options.authGuard, (req: AuthenticatedRequest, res) => {
    const session = req.authSession;
    if (!session) {
      res.status(401).json({ error: 'Sesión no válida.' });
      return;
    }

    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0]?.message ?? 'Contraseña inválida.' });
      return;
    }

    const changed = changeUserPassword(
      options.db,
      session.userId,
      parsed.data.currentPassword,
      parsed.data.newPassword,
    );
    if (!changed) {
      res.status(400).json({ error: 'La contraseña actual no coincide.' });
      return;
    }

    recordAudit(options.db, {
      actor: session.email,
      action: 'auth.password_changed',
      targetType: 'user',
      targetId: session.userId,
      ipAddress: extractClientIp(req),
    });
    res.json({ ok: true });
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
