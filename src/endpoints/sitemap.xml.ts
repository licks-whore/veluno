/** Injected as /sitemap.xml only when a real production URL (ASTRO_SITE) is configured.
 *  The site is a single page, so the sitemap has exactly one entry. */
import type { APIRoute } from 'astro';
import { product } from '../config/product';

export const GET: APIRoute = ({ site }) => {
  const loc = new URL('/', site).href;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${loc}</loc>
  </url>
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
