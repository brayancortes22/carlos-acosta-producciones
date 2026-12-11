import type { NextFunction, Request, Response } from 'express';
import { AUTH_COOKIE_NAME, verifySessionToken } from '../services/authService.js';
import type { AuthSession } from '../types/domain.js';

export interface AuthenticatedRequest extends Request {
  authSession?: AuthSession;
}

export function createAuthGuard(jwtSecret: string) {
  return async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
    const authHeader = req.headers.authorization;
    const bearerToken =
      typeof authHeader === 'string' && authHeader.startsWith('Bearer ')
        ? authHeader.slice(7).trim()
        : null;

    const rawToken = typeof cookieToken === 'string' ? cookieToken : bearerToken;
    if (!rawToken) {
      res.status(401).json({ error: 'Sesión no iniciada.' });
      return;
    }

    const session = await verifySessionToken(rawToken, jwtSecret);
    if (!session) {
      res.status(401).json({ error: 'Sesión inválida o expirada.' });
      return;
    }

    req.authSession = session;
    next();
  };
}
