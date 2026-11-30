// @ts-check
import { execSync } from 'node:child_process';
import { defineConfig } from 'astro/config';

/**
 * Deployment shape is derived from the git remote `origin` — never hardcoded:
 *
 *   - user/org site  (repo = <owner>.github.io) → site https://<owner>.github.io/      base "/"
 *   - project site   (any other repo)           → site https://<owner>.github.io/<repo>/ base "/<repo>"
 *
 * `ASTRO_SITE` / `ASTRO_BASE` remain available as explicit overrides (e.g. a custom
 * domain later: ASTRO_SITE=https://example.com ASTRO_BASE=/).
 * When no repository can be identified (no `origin` remote and not running in
 * GitHub Actions), the site URL stays unset and the build falls back to base
 * "/" — nothing is invented.
 */

/** @returns {{ owner: string, repo: string, userSite: boolean, site: string, base: string } | undefined} */
function detectGitHubPagesTarget() {
  /** @type {string | undefined} */
  let url;
  try {
    url = execSync('git remote get-url origin', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    // No `origin` remote (shallow export, tarball): fall back to the Actions
    // repository context when building on GitHub, otherwise leave it unset.
    url = process.env.GITHUB_REPOSITORY
      ? `https://github.com/${process.env.GITHUB_REPOSITORY}`
      : undefined;
  }
  if (url) {
    const match = url.match(/github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?\/?$/i);
    if (!match) return undefined;
    const owner = match[1];
    const repo = match[2];
    const userSite = repo.toLowerCase() === `${owner}.github.io`.toLowerCase();
    return {
      owner,
      repo,
      userSite,
      site: userSite ? `https://${owner}.github.io/` : `https://${owner}.github.io/${repo}/`,
      base: userSite ? '/' : `/${repo}`,
    };
  }
  return undefined;
}

/** @type {Record<string, string | undefined>} */
const env = /** @type {any} */ (globalThis).process?.env ?? {};
const target = detectGitHubPagesTarget();

const site = env.ASTRO_SITE || target?.site;
const base = env.ASTRO_BASE || target?.base || '/';

export default defineConfig({
  output: 'static',
  site,
  base,
  // robots.txt + sitemap.xml exist only once a real production URL is known.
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
