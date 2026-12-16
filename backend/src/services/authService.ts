import type { DatabaseSync } from 'node:sqlite';
import type { Request } from 'express';
import { SignJWT, jwtVerify } from 'jose';
import { hashPassword, verifyPassword } from '../db/seed.js';
import type { AuthSession } from '../types/domain.js';

interface UserRow {
  id: number;
  email: string;
  password_hash: string;
  role: string;
  full_name: string;
  failed_attempts: number;
  locked_until: string | null;
}

export class AccountLockedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AccountLockedError';
  }
}

export const AUTH_COOKIE_NAME = 'ca_studio_token';
const MAX_FAILED_ATTEMPTS = 5;

export function extractRequestToken(req: Request): string | null {
  const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
  if (typeof cookieToken === 'string' && cookieToken.trim().length > 0) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    const bearer = authHeader.slice(7).trim();
    return bearer.length > 0 ? bearer : null;
  }

  return null;
}

function encodeSecret(secret: string): Uint8Array {
  return new TextEncoder().encode(secret);
}

export function authenticateUser(
  db: DatabaseSync,
  email: string,
  password: string,
): AuthSession | null {
  const normalizedEmail = email.trim().toLowerCase();
  const row = db
    .prepare(
      'SELECT id, email, password_hash, role, full_name, failed_attempts, locked_until FROM users WHERE email = ?',
    )
    .get(normalizedEmail) as UserRow | undefined;

  if (!row) return null;

  if (row.locked_until && new Date(row.locked_until).getTime() > Date.now()) {
    throw new AccountLockedError(
      'Acceso bloqueado temporalmente (15 min) tras varios intentos fallidos.',
    );
  }

  if (!verifyPassword(password, row.password_hash)) {
    const nextAttempts = (row.failed_attempts ?? 0) + 1;
    if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
      const lockUntilIso = new Date(Date.now() + 15 * 60 * 1000).toISOString();
      db.prepare('UPDATE users SET failed_attempts = ?, locked_until = ? WHERE id = ?').run(
        nextAttempts,
        lockUntilIso,
        row.id,
      );
      throw new AccountLockedError(
        'Acceso bloqueado temporalmente (15 min) tras 5 intentos fallidos.',
      );
    }
    db.prepare('UPDATE users SET failed_attempts = ? WHERE id = ?').run(nextAttempts, row.id);
    return null;
  }

  db.prepare('UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE id = ?').run(row.id);

  return {
    userId: row.id,
    email: row.email,
    role: 'admin',
    fullName: row.full_name,
  };
}

export function changeUserPassword(
  db: DatabaseSync,
  userId: number,
  currentPassword: string,
  newPassword: string,
): boolean {
  const row = db
    .prepare('SELECT id, password_hash FROM users WHERE id = ?')
    .get(userId) as { id: number; password_hash: string } | undefined;
  if (!row || !verifyPassword(currentPassword, row.password_hash)) {
    return false;
  }

  const nextHash = hashPassword(newPassword);
  db.prepare(
    'UPDATE users SET password_hash = ?, failed_attempts = 0, locked_until = NULL WHERE id = ?',
  ).run(nextHash, userId);
  return true;
}

export async function signSessionToken(
  session: AuthSession,
  jwtSecret: string,
): Promise<string> {
  return new SignJWT({
    sub: String(session.userId),
    email: session.email,
    role: session.role,
    fullName: session.fullName,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('12h')
    .sign(encodeSecret(jwtSecret));
}

export async function verifySessionToken(
  token: string,
  jwtSecret: string,
): Promise<AuthSession | null> {
  try {
    const { payload } = await jwtVerify(token, encodeSecret(jwtSecret));
    const userId = Number(payload.sub);
    if (!Number.isFinite(userId) || typeof payload.email !== 'string') {
      return null;
    }
    return {
      userId,
      email: payload.email,
      role: 'admin',
      fullName: typeof payload.fullName === 'string' ? payload.fullName : 'Administrador',
    };
  } catch {
    return null;
  }
}
