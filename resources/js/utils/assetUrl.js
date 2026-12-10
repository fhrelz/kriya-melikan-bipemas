/**
 * Resolve asset paths reliably across root deployments (Laravel, Docker, Vercel, Netlify)
 * and subpath deployments (e.g. GitHub Pages with `<base href="/kriya-melikan-bipemas/">`).
 */
export function assetUrl(path) {
  const cleanPath = String(path || '').replace(/^\/+/, '');
  if (typeof document !== 'undefined') {
    const baseHref = document.querySelector('base')?.getAttribute('href');
    if (baseHref) {
      const normalizedBase = baseHref.endsWith('/') ? baseHref : `${baseHref}/`;
      return `${normalizedBase}${cleanPath}`;
    }
  }
  return `/${cleanPath}`;
}
