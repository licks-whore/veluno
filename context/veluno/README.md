# Veluno verified context package

This folder is the hand-off package for building a future **Astro** website about the real Veluno Android app. It is research, not a website. Every claim below is traceable to the Android implementation or to a screenshot captured from the running app.

## Start here

1. **[`prompt.md`](prompt.md)** — comprehensive build brief for the future site.
2. **[`product/`](product/)** — what the app is, features, screens, content/data, distribution.
3. **[`design/`](design/)** — exact colors, typography, components, motion, logo rules.
4. **[`screenshots/INDEX.md`](screenshots/INDEX.md)** — 31 genuine PNG captures from a running emulator.
5. **[`branding/`](branding/)** and **[`assets/`](assets/)** — original vectors, rendered PNGs, favicon, social asset, live-art samples.
6. **[`technical/`](technical/)** — architecture, build, APIs, player, updater, a11y/performance.
7. **[`references/`](references/)** — source map, exact UI copy, verification log.

## Provenance

- Source repo inspected: `/workspaces/workspace` (Android, package `com.veluno.app`).
- 85 Kotlin source files under `app/src/main/java`; 14 files under `app/src/main/res`.
- Screenshots: headless Android emulator, 1080×1920 at 420 dpi, Android 15 / API 35, app build `1.0.0-debug` installed from the local debug APK.
- Live content came from the app's real `nxsha.space` feed.
- The public update manifest URL was live-checked and returned GitHub Pages “Site not found” at verification time. No update dialog was fabricated.

## Rules for using this package

- Do not invent features, screens, prices, download links, testimonials, or assets.
- Do not treat the debug APK as a production download.
- Do not add an About or Contact section; they are not part of the brief.
- Do not wrap the design in an iOS device frame or use generic SaaS gradients.
- Use only the real palette, real copy, and real vectors/PNGs supplied here.
- Preserve dark-only, high-contrast, reduced-motion, keyboard/touch accessibility.

## Exact context path

`/workspaces/veluno-web/context/veluno/`
