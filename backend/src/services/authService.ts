import type { DatabaseSync } from 'node:sqlite';
import type { Request } from 'express';
import { SignJWT, jwtVerify } from 'jose';
import { verifyPassword } from '../db/seed.js';
import type { AuthSession } from '../types/domain.js';

interface UserRow {
  id: number;
  email: string;
  password_hash: string;
  role: string;
  full_name: string;
}

export const AUTH_COOKIE_NAME = 'ca_studio_token';

/** Extrae el JWT desde la cookie HttpOnly o la cabecera Authorization Bearer. */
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
  const row = db
    .prepare('SELECT id, email, password_hash, role, full_name FROM users WHERE email = ?')
    .get(email.trim().toLowerCase()) as UserRow | undefined;

  if (!row || !verifyPassword(password, row.password_hash)) {
    return null;
  }

  return {
    userId: row.id,
    email: row.email,
    role: 'admin',
    fullName: row.full_name,
  };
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
