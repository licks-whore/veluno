/** Injected as /sitemap.xml only when a real production URL (site) is configured.
 *  The site is a single page, so the sitemap has exactly one entry. */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  // Only injected once a real production URL exists; never invent one.
  if (!site) return new Response('Not available', { status: 404 });
  // Base-aware: the site URL carries the deployment subpath (`/<repo>/`).
  const root = new URL(site);
  if (!root.pathname.endsWith('/')) root.pathname += '/';
  const loc = root.href;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${loc}</loc>
  </url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
