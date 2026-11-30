# Icons and logo (two distinct marks)

## 1. Launcher / app icon — authoritative

Source: `app/src/main/res/drawable/ic_veluno_launcher.xml` (comment calls it “the exact supplied Vector Drawable (authoritative source)”).

- 108×108 dp adaptive icon, 512×512 viewport.
- Rounded-square tile path from 16 to 496 with radius implied by cubic corners; linear gradient `#1F1C19 → #141210 → #0A0908`.
- 1.5 px hairline stroke `#14FFFFFF` (alpha 0x14).
- Inner circle: `A176,176`, fill `#3B2B20 → #241A13`, `fillAlpha 0.6`.
- Orange V: left stroke gradient `#FFB782 → #FF7A18 → #D95800`; right stroke solid `#FFB782`.

Adaptive split:

- `ic_veluno_bg.xml` — full 512×512 tile gradient.
- `ic_veluno_fg.xml` — circle + V scaled `0.62` around pivot `(256,256)` inside the adaptive safe zone.
- `res/mipmap-anydpi-v26/ic_launcher.xml` — background/foreground/monochrome mapping.

Web exports:

- `../branding/app-icon-original/ic_veluno_launcher.svg`
- `../branding/app-icon-original/veluno-app-icon-512.png`
- `../branding/app-icon-original/veluno-app-icon-1024.png`
- `../assets/icons/favicon.png`, `favicon.ico`, `apple-touch-icon.png`, `social-square.png`

## 2. Splash logo

Source: `app/src/main/res/drawable/ic_splash_logo.xml`; used by `windowSplashScreenAnimatedIcon` in `res/values/themes.xml`.

- Same circle + V paths as the launcher icon.
- Group scale `0.86` around `(256,256)` so the system circular mask does not crop it.
- Splash window background is `#0A0908`, not the app's `#08090D`.

Web export: `../branding/logo/ic_splash_logo.svg` and `veluno-splash-logo-512.png`.

## 3. In-app `VelunoLogo` composable

Source: `app/src/main/java/com/veluno/app/ui/components/VelunoLogo.kt`.

- Rounded tile radius `size / 4`, linear gradient `#111D38 → #04050A`.
- Stroked V path with round cap/join, width `14%` of the inner canvas, gradient `#FFC06E → #ED5200`.
- Inner canvas is `52%` of the tile size.
- **Not reachable on any captured screen**; the definition exists in source but no current screen calls it. Use only as a documented secondary mark, never as a replacement for the launcher icon.

Web export: `../branding/logo/veluno-inapp-logo.svg` and `veluno-inapp-logo-512.png`.

## Conversion notes

- SVGs were generated from the exact Android `pathData` strings; no paths were redrawn or simplified.
- Android gradient start/end coordinates were mapped to SVG `gradientUnits="userSpaceOnUse"` using the same numeric values and stop offsets. Colors and alphas are verbatim.
- Group scale/pivot was converted to SVG `translate(...) scale(...) translate(...)`.
- PNGs were rasterized from those SVGs at square dimensions; the original 512×512 viewport aspect ratio is preserved.
- If pixel-perfect parity with a future production icon is required, compare against a device launcher capture; the supplied Android vectors remain the source of truth.

## Rules

- Never place text inside the V or alter its stroke proportions.
- Do not swap the brown/orange launcher mark for the blue in-app mark in app-download contexts.
- Do not put the icon in a white circle, iOS squircle, or generic app-store badge.
- Favicon and social assets are derived directly from the authoritative launcher vector.
