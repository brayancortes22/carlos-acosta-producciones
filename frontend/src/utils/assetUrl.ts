export function assetUrl(path: string): string {
  if (
    !path ||
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('blob:') ||
    path.startsWith('data:')
  ) {
    return path;
  }

  if (path.startsWith('/uploads/') || path.startsWith('/api/')) {
    return apiUrl(path);
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export function apiUrl(path: string): string {
  const apiBase = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '');
  if (!apiBase || path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return `${apiBase}${path.startsWith('/') ? path : `/${path}`}`;
}
