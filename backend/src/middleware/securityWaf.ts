import type { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';

const SCANNER_PATTERNS = [
  /sqlmap/i,
  /nikto/i,
  /masscan/i,
  /wpscan/i,
  /acunetix/i,
  /nessus/i,
  /dirbuster/i,
  /gobuster/i,
];

export function extractClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0]?.trim() ?? req.ip ?? 'unknown';
  }
  return req.ip ?? req.socket.remoteAddress ?? 'unknown';
}

export function scannerFilter(req: Request, res: Response, next: NextFunction): void {
  const ua = req.headers['user-agent'] ?? '';
  if (typeof ua === 'string' && SCANNER_PATTERNS.some((pattern) => pattern.test(ua))) {
    res.status(403).json({ error: 'Acceso denegado por política de seguridad.' });
    return;
  }
  next();
}

export function honeypotGuard(fieldName = 'website_url') {
  return (req: Request, res: Response, next: NextFunction): void => {
    const trap = req.body?.[fieldName];
    if (typeof trap === 'string' && trap.trim().length > 0) {
      res.status(400).json({ error: 'Solicitud rechazada por verificación anti-spam.' });
      return;
    }
    next();
  };
}

export function createRateLimiters(isTestMode: boolean) {
  const noopIfTest = () => isTestMode;

  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    skip: noopIfTest,
    message: { error: 'Demasiados intentos de acceso. Intenta nuevamente en 15 minutos.' },
  });

  const bookingLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    skip: noopIfTest,
    message: { error: 'Demasiadas solicitudes de reserva desde esta IP. Espera unos minutos.' },
  });

  const uploadLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 40,
    standardHeaders: true,
    legacyHeaders: false,
    skip: noopIfTest,
    message: { error: 'Límite temporal de cargas alcanzado. Espera unos minutos.' },
  });

  return { authLimiter, bookingLimiter, uploadLimiter };
}
