import { apiUrl } from '../utils/assetUrl';

export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export class StaticHostFallbackError extends Error {}

const CROSS_ORIGIN_TOKEN_KEY = 'ca_studio_cross_origin_token';

export function isCrossOriginApi(): boolean {
  if (typeof window === 'undefined') return false;
  const resolved = apiUrl('/api/health');
  if (!resolved.startsWith('http://') && !resolved.startsWith('https://')) return false;
  try {
    return new URL(resolved).origin !== window.location.origin;
  } catch {
    return false;
  }
}

export function getCrossOriginToken(): string | null {
  if (!isCrossOriginApi()) return null;
  try {
    return window.sessionStorage.getItem(CROSS_ORIGIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setCrossOriginToken(token: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!token || !isCrossOriginApi()) {
      window.sessionStorage.removeItem(CROSS_ORIGIN_TOKEN_KEY);
    } else {
      window.sessionStorage.setItem(CROSS_ORIGIN_TOKEN_KEY, token);
    }
  } catch {
    // Modo privado sin sessionStorage disponible
  }
}

export async function requestJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  const crossToken = getCrossOriginToken();
  let response: Response;
  try {
    response = await fetch(apiUrl(url), {
      credentials: 'include',
      ...init,
      headers: {
        ...(init.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        ...(crossToken ? { Authorization: `Bearer ${crossToken}` } : {}),
        ...(init.headers ?? {}),
      },
    });
  } catch {
    throw new StaticHostFallbackError('Servidor backend no accesible en este entorno.');
  }

  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    throw new StaticHostFallbackError(
      'Modo preview estático: el administrador CMS requiere el servidor Node activo.',
    );
  }

  const data = (await response.json().catch(() => ({}))) as { error?: string } & T;
  if (!response.ok) {
    if (response.status === 401) {
      setCrossOriginToken(null);
    }
    throw new ApiError(data.error ?? `Error HTTP ${response.status}`, response.status);
  }
  return data;
}

export async function fetchAuthorizedBlob(url: string): Promise<Blob> {
  const crossToken = getCrossOriginToken();
  const response = await fetch(apiUrl(url), {
    credentials: 'include',
    headers: crossToken ? { Authorization: `Bearer ${crossToken}` } : undefined,
  });
  if (!response.ok) {
    throw new ApiError(`No se pudo descargar el respaldo (HTTP ${response.status}).`, response.status);
  }
  return response.blob();
}
