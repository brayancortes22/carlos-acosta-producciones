import type { NextFunction, Request, Response } from 'express';
import { extractRequestToken, verifySessionToken } from '../services/authService.js';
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
    const rawToken = extractRequestToken(req);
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
