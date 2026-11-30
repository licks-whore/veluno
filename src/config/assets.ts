/**
 * Central asset configuration — the single place that resolves static asset URLs
 * against the deployment base path.
 *
 * GitHub Pages serves this project under a subpath (`/<repo>/`), so a root-relative
 * `/media/…` would escape the project directory. Every public asset reference goes
 * through `asset()` / `ASSETS` so there is exactly one resolution strategy:
 *
 *   - local dev:   BASE_URL = base from astro.config.mjs
 *   - project site: BASE_URL = /<repo>
 *   - user site / custom domain at root: BASE_URL = /
 */
export const APP_CONFIG = {
  /** Deployment base path, e.g. `/veluno` on a project site, `/` at a domain root. */
  BASE_PATH: import.meta.env.BASE_URL,
};

/** Base path without a trailing slash ('' when deployed at the domain root). */
const basePath = APP_CONFIG.BASE_PATH.endsWith('/')
  ? APP_CONFIG.BASE_PATH.slice(0, -1)
  : APP_CONFIG.BASE_PATH;

/**
 * Resolve a root-relative `public/` asset path against the base path.
 * Idempotent: a path already under the base path is returned unchanged.
 */
export function asset(path: string): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  if (!basePath || p === basePath || p.startsWith(`${basePath}/`)) return p;
  return `${basePath}${p}`;
}

/** Named references for the fixed, reusable assets. */
export const ASSETS = {
  /** Site root (always base-aware — never a bare `/`). */
  home: asset('/'),
  favicon: asset('/favicon.ico'),
  faviconPng: asset('/favicon.png'),
  appleTouchIcon: asset('/apple-touch-icon.png'),
  socialImage: asset('/social-square.png'),
  logo: asset('/icons/ic_splash_logo.svg'),
  appIcon: asset('/icons/veluno-app-icon-512.png'),
  sitemap: asset('/sitemap.xml'),
} as const;
