/** Injected as /robots.txt only when a real production URL (ASTRO_SITE) is configured. */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  // Only injected once a real production URL exists; never invent one.
  if (!site) return new Response('Not available', { status: 404 });
  // Base-aware absolute URLs: keep the site path (project subpath) intact.
  const root = new URL(site);
  if (!root.pathname.endsWith('/')) root.pathname += '/';
  const sitemap = new URL('sitemap.xml', root).href;
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
