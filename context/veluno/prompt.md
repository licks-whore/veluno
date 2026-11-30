# Veluno website — build brief for a future Astro implementation

You are building the **future public website** for Veluno, an Android movie/TV catalogue client. This repository currently contains only research context; **do not modify the Android app** and **do not invent product facts**. Use this folder as the single source of truth.

## 0. Non-negotiable constraints

- **Framework:** Astro with TypeScript/HTML/CSS. Deploy to **Cloudflare Pages**. Keep JavaScript lightweight and progressive; prefer CSS and Web APIs over frameworks or animation libraries.
- **No website has been built yet.** This brief is the specification for that future work. Do not publish placeholder pages that look finished.
- **No invented product surface.** The app has Home, Search, Saved, Settings, Browse, Detail and Player screens. There is no public web player, no account system, no pricing tier, no testimonials, no blog, and no About/Contact section in the brief.
- **No iOS framing.** Do not render the experience inside a fake iPhone shell, browser chrome, or device mockup.
- **No generic SaaS look.** Avoid purple/blue gradient hero templates, floating glass cards with no provenance, stock photography, and “feature tile” clichés.
- **Dark-only identity.** The app is dark-only. Keep the site dark-only unless the real Android app adds a light theme.
- **Real download discipline.** The debug APK is **not** a production artifact. The configured production manifest URL is public but returned “Site not found” during verification. Do not hard-code a fake APK link. Only surface a download CTA when a real, verified production `update.json` + `.apk` are available.
- **Accessibility and motion are product requirements**, not polish. Respect `prefers-reduced-motion`, keyboard focus, touch targets, semantic structure, and text scaling.

## 1. Product truth

Veluno is an Android client for browsing a live movie/TV catalogue sourced from `nxsha.space`. It presents featured titles, discovery rows, search suggestions, filtered browsing, title details, seasons/episodes, a local favorites/history library, playback with Media3, and an in-app updater.

- Package: `com.veluno.app`; debug package: `com.veluno.app.debug`.
- Version observed: `1.0.0-debug` / versionCode `1`.
- Platform: Kotlin + Jetpack Compose, minSdk 26, target/compileSdk 36.
- Content is remote and live; the app ships no poster/backdrop image assets of its own.
- Favorites, history, and preferences are stored only on the device.
- Start.io ads are present in the app; the debug build used test ads. The website is not an ad surface.

Source: [`product/overview.md`](product/overview.md), [`technical/platform-and-build.md`](technical/platform-and-build.md).

## 2. Creative direction: “cinematic catalogue observatory”

Build a **single, scroll-driven spatial experience** that feels like moving through a dark projection room around a living catalogue — not a landing page with stacked sections.

The spatial metaphor must come from real app behavior:

| Site act | Real app source | Spatial translation |
|---|---|---|
| Threshold | Splash screen, `#0A0908`, circular Veluno mark | A near-black field with the original circular mark emerging; no fake app frame |
| Featured orbit | Home hero carousel, auto-advancing every 6.5 s | A slowly rotating layered stage of real featured backdrops, with numbered navigation |
| Catalogue field | Home rows + Browse grid | A tilted depth field of poster cards that resolves into an accessible flat grid |
| Continuum | Continue Watching card | A single horizontal “timeline” rail with real progress metadata |
| Control room | Settings + Privacy copy | A calm, low-contrast panel that reveals exact preference language |
| Horizon | Version/update row | An honest release/status end card, not a fake install flow |

Use perspective, parallax, and depth **only to organize attention**. The content must settle into a legible, conventional document structure for keyboard/screen-reader users and reduced-motion users.

### Suggested scroll choreography

1. **Act 0 — threshold.** Full-viewport `#0A0908`. Center the original splash logo at a restrained size. A thin orange line or the real circular mark can be the only motion. Scroll cue uses the real `Brand300`.
2. **Act 1 — featured orbit.** Pin a stage for several viewport heights. Each featured title occupies a plane with its real backdrop, title, year, rating, and one real action label (`Play`, `Details`, `Add to favorites` / `Remove from favorites`). Use scroll progress to advance between the five observed hero titles; do not invent copy.
3. **Act 2 — catalogue field.** Cards drift from a shallow 3D fan into a precise grid. Include the observed row headings (`🔥 Trending Movies`, `🔥 India’s Top Movies`, `📺 Trending TV Shows`, `📺 Latest TV Shows`, `🏆 Top Rated Movies`). Each card keeps the real 2:3 poster ratio, 16 dp-equivalent radius, star rating badge, and `SERIES` tag where applicable.
4. **Act 3 — continuum.** A wide landscape strip for `Continue watching`, `Pick up where you left off`, episode label, title, and remaining-time badge. This nods to the real landscape navigation rail without showing a device.
5. **Act 4 — control room.** Reveal the exact Settings copy for Video quality, Language, Subtitles, Privacy. Keep it quiet and factual; no “enterprise-grade” marketing language.
6. **Act 5 — horizon.** Show the real version line `Version 1.0.0-debug` only as verification context; for public output, show the stable release facts that are actually available. If no verified production APK is configured, say so plainly or omit the CTA. Never link the debug APK.

### 3D/spatial implementation rules

- Prefer CSS `perspective`, `transform: translate3d/rotateX/rotateY`, layered opacity, and `clip-path`. Keep the depth illusion shallow enough that text remains readable.
- Optional WebGL/canvas is acceptable only for the backdrop glow or star-field-like depth constructed from the real radial gradients; it must not replace semantic HTML content.
- No heavy 3D engine. Target **<30 KB total custom JS** (gzipped) and no client-side framework runtime.
- Use `IntersectionObserver` and CSS custom properties driven by scroll position. `animation-timeline: view()` may be used as progressive enhancement with a JS fallback.
- Layer order and depth must never obscure focusable elements or reduce contrast below the app's real palette relationships.

## 3. Exact visual system

Use the tokens below exactly. CSS equivalents are in [`design/color-system.md`](design/color-system.md) and [`assets/gradients/README.md`](assets/gradients/README.md).

### Core colors

- Background / Ink950: `#08090D`
- Surface / Ink900: `#0D0F16`
- Menu / Ink850: `#121521`
- Placeholder / Ink800: `#171B2A`
- Ink700: `#232839`
- Brand200 `#FFD4AD`, Brand300 `#FFB36B`, Brand400 `#FF9540`, Brand500 `#FF7A18`, Brand600 `#E86200`
- Slate200 `#E2E8F0`, Slate300 `#CBD5E1`, Slate400 `#94A3B8`, Slate500 `#64748B`, Slate600 `#475569`
- White05 `#0DFFFFFF`, White10 `#1AFFFFFF`, White15 `#26FFFFFF`, White40 `#66FFFFFF`
- Error `#FF6B6B`
- Splash background: `#0A0908`

### Real backdrop

The app paints `#08090D` with two fixed radial glows:

- Orange: `radial-gradient(circle 1400px at x=1200,y=0, rgba(255,122,24,0.20) → transparent)`
- Blue: `radial-gradient(circle 1200px at x=0,y=200, rgba(58,75,138,0.133) → transparent)`

Do not substitute a generic multicolor gradient. These two glows are the only ambient gradient system.

### Typography

System sans-serif only. No custom font files exist in the app.

- `displayLarge`: 52 / 56, weight 900, tracking −1.5
- `headlineLarge`: 36 / 42, weight 800, tracking −0.8
- `headlineMedium`: 28 / 34, weight 700, tracking −0.4
- `headlineSmall`: 24 / 30, weight 700, tracking −0.3
- `titleLarge`: 20 / 26, weight 700
- `titleMedium`: 16 / 22, weight 600
- `bodyLarge`: 16 / 25, weight 400
- `bodyMedium`: 14 / 21, weight 400
- `bodySmall`: 12 / 18, weight 400
- `labelSmall`: 10 / 14, weight 700, tracking 1.2

Use `clamp()` for responsive display sizes, but preserve the ratios and weights. See [`design/typography.md`](design/typography.md).

### Shape and rhythm

- Pills: full radius; primary pill background `Brand500`, text `Ink950`.
- Ghost pill: `White05` fill, `White15` border, white text.
- Cards: 16 dp-equivalent radius, `Ink800` placeholder, `White10` 1 px border.
- Chips: full radius, `White05` fill / `White10` border; accent chips use `rgba(255,122,24,0.15)` fill and `rgba(255,122,24,0.33)` border.
- Surfaces/dialogs: 26 dp-equivalent radius, `Ink900`, `White10` border.
- Page padding breakpoints: <600 → 16, <960 → 24, else 40 dp-equivalent.
- Media grid columns by width: 2 / 3 / 4 / 5 / 6 / 7 at 600 / 840 / 1100 / 1400 / 1600 boundaries.
- Navigation: floating translucent pill `#E60D0F16` on portrait; 64 dp rail on landscape or ≥840 dp. On the web, express this as a semantic nav that adapts, not as a fake mobile overlay.

## 4. Components to recreate faithfully

- **VelunoChip** — metadata pill; `labelMedium`; accent variant uses `Brand200`.
- **RatingBadge** — star + rating on `CC08090D`, `Brand300` star.
- **PrimaryPill / GhostPill** — `Play`, `Details`, `View all`, `Browse the catalog`.
- **MediaCard** — 2:3 poster, bottom scrim, optional `SERIES` tag, favorite bubble, rating badge, title/year/rating metadata.
- **SectionHeader** — title + subtitle + `View all` action in `Brand300`.
- **ContinueWatchingCard** — landscape still, `S# E#` tag, progress text, title and subtitle.
- **Dropdown menus** — fixed-height scrollable lists on `Ink850`; observed labels include `Most popular`, `Highest rated`, `Newest`, genre names, languages, years.
- **Dialog surfaces** — `Ink900`, `White10` border, 26 radius, centered icon badge, `Brand500` primary button with `Ink950` text.
- **Empty/Error states** — factual copy such as `Nothing matched "…".`, `No favorites yet`, `This video couldn't be played right now.`

Full details: [`design/components.md`](design/components.md), exact strings: [`references/exact-copy.md`](references/exact-copy.md).

## 5. Motion

Real app motion to echo:

- Hero carousel advances every **6.5 s**; navigation transitions use 120–220 ms fades/slides.
- Controls fade in 150 ms / out 200 ms.
- Loading shimmer: 900 ms linear reverse repeat.
- Dialogs use `animateContentSize`; update status text crossfades.
- Player supports drag-to-seek preview, hold-to-2× (420 ms), pinch zoom 1–4×, and non-persistent speed release.

Web motion rules:

- Every animated element must have a reduced-motion state: no autoplay, no parallax, no transform travel; content appears in normal document order.
- Provide a visible pause control for any carousel-like motion.
- Never animate on `hover` only; keyboard and touch must reveal the same state.
- Keep motion under ~400 ms for state changes; long scroll choreography must be interruptible by scrolling upward.

See [`design/motion.md`](design/motion.md).

## 6. Content and information architecture

Recommended single-page IA (no About/Contact):

1. `#threshold` — logo and product statement
2. `#featured` — real hero titles and actions
3. `#catalogue` — real row headings and poster grid
4. `#continuity` — continue-watching strip
5. `#preferences` — settings/privacy copy
6. `#release` — real distribution status

Do not add navigation items that do not correspond to these acts. The app's own bottom nav labels (`Home`, `Search`, `Saved`, `Settings`) may be used as a compact semantic index, but the site must not pretend to be the app shell.

Use real observed titles only in examples: Avengers: Doomsday, The Hunger Games: Sunrise on the Reaping, The Odyssey, Spider-Man: Brand New Day, Avatar Aang: The Last Airbender, Dune: Prophecy, The Hidden Hand, and other titles present in [`product/content-and-data.md`](product/content-and-data.md). Live content changes; treat examples as captured data, not permanent inventory.

## 7. Branding assets

Two distinct marks exist. Do not merge them.

1. **Launcher/app icon** — rounded-square dark brown/black gradient tile, circular brown ring, orange gradient V. Authoritative vector: [`branding/app-icon-original/ic_veluno_launcher.xml`](branding/app-icon-original/ic_veluno_launcher.xml). Web SVG/PNG exports are in the same folder.
2. **Splash logo** — circular portion only, used by the system splash screen: [`branding/logo/ic_splash_logo.svg`](branding/logo/ic_splash_logo.svg).
3. **In-app `VelunoLogo` composable** — blue tile gradient `#111D38 → #04050A` with stroked orange V `#FFC06E → #ED5200`. It is real source code but **not reachable on any captured screen**; use only if a future site needs a secondary mark, and label it accurately.

Ready-to-use:

- Favicon: [`assets/icons/favicon.png`](assets/icons/favicon.png) and [`favicon.ico`](assets/icons/favicon.ico)
- Touch icon: [`assets/icons/apple-touch-icon.png`](assets/icons/apple-touch-icon.png)
- Square social/OG: [`assets/icons/social-square.png`](assets/icons/social-square.png)
- App icon PNGs: [`branding/app-icon-original/`](branding/app-icon-original/)
- Logo PNGs: [`branding/logo/`](branding/logo/)

Never stretch, recolor, add text inside, or mask the icon into a different shape. The social asset uses the original icon centered on the real splash background `#0A0908`.

## 8. SEO, performance, and accessibility

### SEO

- Static, crawlable HTML for all copy; no content hidden only in canvas/WebGL.
- One `<h1>` in the threshold act; sequential `<h2>` per act.
- Metadata: title, description, canonical URL, `og:title`, `og:description`, `og:image` → `social-square.png`, `og:type="website"`, `theme-color="#08090D"`.
- Add `robots`, sitemap, and JSON-LD only when the real production URL/domain exists. Do not invent URLs.

### Performance

- Astro static output; zero JS by default.
- Add at most one small island for scroll orchestration and one for carousel pause/next controls.
- Lazy-load below-the-fold backdrops/posters; use `loading="lazy"` and `decoding="async"`.
- Prefer `aspect-ratio` boxes to prevent layout shift.
- Self-host only the supplied assets. Remote TMDB sample images are reference-only; verify rights before deployment.
- Cloudflare Pages: immutable caching for hashed assets, HTML with short revalidation, Brotli/gzip enabled.

### Accessibility

- `prefers-reduced-motion: reduce` disables autoplay, parallax, pinned transform sequences, and smooth scroll; reveals all acts statically.
- Keyboard: visible focus ring in `Brand300`, skip link, operable carousel controls, no keyboard traps in pinned sections.
- Touch: minimum 44×44 CSS px targets; do not rely on hover for actions.
- Screen readers: real headings/lists/buttons; meaningful `alt` text; decorative glow `aria-hidden`.
- Contrast: keep white/Slate200 on Ink950/Ink900; use `Brand300` for small text links, not `Brand500` on dark for body copy.
- Do not autoplay audio/video. The website does not embed playback.

## 9. Distribution truth

- Release config expects a public HTTPS manifest and host allow-list; manifest fields: `versionCode`, `versionName`, `minimumVersionCode`, `channel`, `mandatory`, `releaseNotes`, `apkUrl`, `sha256`, `publishedAt`.
- Validation requires HTTPS, expected host, no credentials/fragment, `.apk` path, 64-char hex SHA-256, and bounded notes.
- Default production manifest URL checked: `https://abhishek-vision.github.io/veluno/updates/stable/update.json` → 404 during verification.
- Debug build has update checks disabled unless explicitly configured for a local debug manifest.
- Never publish `app/build/outputs/apk/debug/app-debug.apk` as the download. Never include signing keys or secrets.

See [`product/distribution.md`](product/distribution.md) and [`technical/updates.md`](technical/updates.md).

## 10. Anti-pattern checklist

Reject any draft that:

- calls itself “Veluno — Watch Movies Online Free” or implies web streaming;
- uses a device mockup, iOS chrome, or fake status bar;
- invents a login, subscription, pricing, testimonials, or an About/Contact section;
- uses a generic purple gradient or stock “cinema” photo;
- recolors the orange V or replaces it with an emoji/icon font;
- links the debug APK or a guessed download URL;
- hides essential text inside WebGL/canvas with no HTML fallback;
- auto-advances content with no pause and no reduced-motion alternative;
- changes the real settings/privacy copy into marketing claims.

## 11. Definition of done for the future site

- Astro + TypeScript static build deploys to Cloudflare Pages.
- All visible product copy and examples trace back to this context package.
- 31 reference screenshots and the supplied vectors/PNGs remain in `context/veluno/` unchanged as the audit trail.
- Spatial act is legible and usable on touch, keyboard, screen reader, and reduced-motion.
- Lighthouse-style checks: no layout shift from media, no render-blocking custom font, minimal JS, accessible contrast.
- No debug APK, signing material, invented manifest, or fake external link ships.
