# veluno-web — the official Veluno product website

A premium, immersive landing page for the **Veluno Android app** — a dark-only client for browsing
a live movie and TV catalogue. Built with **Astro 5 + TypeScript**, static output deployed to
GitHub Pages (base path derived from the git remote), GSAP + ScrollTrigger loaded on demand, no
framework runtime.

The research package in `context/veluno/` is reproduced unchanged (audit trail). Every fact on the
page — features, settings copy, version, Android requirement — traces to that package. Nothing is
invented.

## Run

```bash
npm install
npm run dev       # http://localhost:4321/veluno — served under the deployment base path
npm run build     # static site in dist/
npm run preview
npm run check     # astro check — 0 errors at delivery
```

Deploy is automatic: `.github/workflows/deploy.yml` builds `dist/` and publishes it with the
official GitHub Pages actions on every push to `main` (or manually via *Run workflow*). The
canonical site URL and base path are derived in `astro.config.mjs` from `git remote get-url
origin` (project site → `/<repo>`), so no username or repository name is hardcoded anywhere.
`public/_headers` (Cloudflare caching rules) is kept for a future Cloudflare deployment and is
ignored by GitHub Pages.

## ⚠️ Download configuration — the one thing to fill in

`src/config/product.ts` is the single source of truth. The **Download APK** action is real only
when `product.download.apkUrl` points at the signed, published release APK:

```ts
download: {
  apkUrl: null,            // ← set to 'https://<host>/…/veluno-1.0.0.apk' once published
  apkSizeMB: null,         // ← actual APK size, or leave null
  releaseNotesUrl: null,   // ← notes URL, or leave null
  version: '1.0.0',
  versionCode: 1,
  androidMin: '8.0',       // minSdk 26
  ...
}
```

Until `apkUrl` is set:

- every **Download APK** CTA (nav, hero, closing) routes to the download section;
- the download section shows a **disabled** Download button with an explicit
  "Not published yet" status — never a fake download, never a link to the debug build
  (`1.0.0-debug`), which is the only build observed in the research.

The moment `apkUrl` is set (must be `https://`), the same components render a real
`<a download>` to the APK, and the status line switches to the release version with
release notes when `releaseNotesUrl` is also set.

## Structure

```
src/
  config/product.ts      ALL product facts, features copy, install steps, download config
  config/assets.ts       base-path-aware asset resolver: APP_CONFIG.BASE_PATH, asset(), ASSETS
  layouts/Base.astro     head/SEO, backdrop, particles, nav, footer
  pages/index.astro      Hero → Intro → Features → Gallery → Download → Install → Closing
  pages/404.astro
  components/            Hero, Intro, Features, Gallery, Download, Install, Closing, Nav,
                         Frame (device bezel), Fragment (floating UI close-up), Icon,
                         DownloadCta, ParticleField
  scripts/motion.ts      orchestration: pointer parallax, reveals (+safety pass), hero intro,
                         fragment drift, pinned gallery pan — GSAP is dynamically imported and
                         never downloaded under reduced motion
  scripts/particles.ts   hand-rolled canvas dust field (DPR-capped, pauses when tab hides)
  styles/                tokens · base · site · scenes · motion
  endpoints/             robots.txt.ts, sitemap.xml.ts — only emitted when ASTRO_SITE is set
public/
  media/screens/         authentic screenshots, WebP (720px, from context/veluno/screenshots)
  media/frags/           cropped UI close-ups used as floating fragments
  artwork/               earlier poster/still crops + provenance manifest (kept)
tools/                   prepare/crop scripts used to produce the media
```

## SEO

Title, description, Open Graph/Twitter cards, theme-color, favicons from the product identity are
always emitted. Canonical URL, `og:url`, absolute `og:image`, `robots.txt`, `sitemap.xml` and
SoftwareApplication JSON-LD are emitted **only** when a real domain exists — for GitHub Pages the
URL is derived automatically from `git remote get-url origin`; override it with `ASTRO_SITE` (and
`ASTRO_BASE`) for a custom domain. No URL is invented.

## Motion & accessibility contract

- No JavaScript / `prefers-reduced-motion: reduce` → everything visible in document order, native
  snap-scroll gallery, no particles, no pinning, no parallax. Verified headless.
- GSAP + ScrollTrigger load as two async chunks (~45 KB gz) only when motion is allowed.
- A scroll safety pass reveals any element that scrolled past while hidden.
- Focus rings (Brand300), 44px nav/footer targets, skip link, decorative layers `aria-hidden`,
  gallery is keyboard-scrollable, all images have alt text, small-text contrast ≥ 7.4:1
  (footer legal raised from Slate500 to Slate400: 4.2 → 7.8:1).

## Verified at delivery (2026-11-30)

- `astro check`: 0 errors. Build: 2 pages. HTML 5 KB gz; app script 2 KB gz; CSS 4 KB gz.
- Chromium at 1440×900 / 375×812 / 844×390 / reduced-motion / no-JS: no horizontal overflow,
  0 broken images, one `<h1>`, no broken anchors, no external links, no console errors,
  pinned gallery works on desktop, native swipe on mobile, disabled download state honest.

## Provenance & assumptions

- Screenshots and UI close-ups come from the research package's captures; Avengers artwork from
  the supplied samples. Rights remain with their owners — replace with licensed assets before
  launch if required.
- Facts used: features from `product/features.md`, player behaviours from `technical/player.md`,
  settings/privacy copy verbatim, update transport (30-min checks, HTTPS-only, SHA-256) from
  `product/distribution.md`, Android 8.0+ from minSdk 26.
- Assumptions: the gallery/feature framing crops were chosen by visual inspection; v1.0.0 is the
  release configuration in the build (not yet published — shown as "pending"); "two minutes" in
  the download heading is ordinary install pacing, not a measured claim.
