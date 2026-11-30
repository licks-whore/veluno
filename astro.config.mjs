// @ts-check
import { defineConfig } from 'astro/config';

// Deployment target: Cloudflare Pages, static output (caching rules in public/_headers).
//
// The production `site` URL is intentionally NOT invented. Set it here, or export the
// ASTRO_SITE environment variable in Cloudflare Pages, once the real domain exists.
// Only then does the build emit the canonical URL, absolute og:image, robots.txt,
// sitemap.xml and JSON-LD (see src/layouts/Base.astro and src/endpoints/).
/** @type {Record<string, string | undefined>} */
const env = /** @type {any} */ (globalThis).process?.env ?? {};
const site = env.ASTRO_SITE || undefined;

export default defineConfig({
  output: 'static',
  site,
  integrations: site
    ? [
        {
          name: 'veluno-seo-when-published',
          hooks: {
            'astro:config:setup': ({ injectRoute }) => {
              injectRoute({ pattern: '/robots.txt', entrypoint: './src/endpoints/robots.txt.ts' });
              injectRoute({ pattern: '/sitemap.xml', entrypoint: './src/endpoints/sitemap.xml.ts' });
            },
          },
        },
      ]
    : [],
});
