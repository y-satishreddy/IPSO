/**
 * Resolves public asset paths against Vite's BASE_URL so assets load reliably
 * on both root domains (localhost) and GitHub Pages subpaths (/IPSO/).
 */
export function assetUrl(path) {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanPath = String(path).replace(/^\/+/, '');
  return `${base}/${cleanPath}`;
}
