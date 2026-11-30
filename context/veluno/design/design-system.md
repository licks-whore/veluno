# Design system overview

Veluno's design system is exact and compact: a dark-only Material3 scheme, a custom token object, system typography, and a small set of reusable Compose components. There are no custom fonts, no illustration system, and no light theme.

Authoritative source: `app/src/main/java/com/veluno/app/ui/theme/Theme.kt`, with XML mirrors in `app/src/main/res/values/colors.xml` and `themes.xml`.

## Theme composition

- `VelunoTheme` installs a `darkColorScheme` mapping Material roles to Veluno tokens.
- `VelunoBackdrop` paints the fixed radial glows and the Ink950 base behind all content.
- `isSystemInDarkTheme` is imported but the theme is intentionally dark-only.

## Responsive rules

| Rule | Values |
|---|---|
| Page horizontal padding | `<600dp → 16dp`, `<960dp → 24dp`, else `40dp` |
| Navigation rail | `width > height || width >= 840dp` |
| Media grid columns | `2 / 3 / 4 / 5 / 6 / 7` at `<600 / <840 / <1100 / <1400 / <1600 / else` |
| Hero height | `360 / 440 / 520 / 600dp` at `<380 / <600 / <960 / else` |
| Media row card width | `140 / 158 / 172dp` at `<380 / <600 / else` |
| Bottom clearance | system nav/cutout/gesture insets + `96dp` nav (or `24dp`) + `60dp` mini-player when present |

## Surface hierarchy

1. `Ink950 #08090D` — base/backdrop.
2. `Ink900 #0D0F16` — cards, dialogs, bottom nav pill at 90% alpha (`#E60D0F16`).
3. `Ink850 #121521` — dropdown menus and dialog note lists.
4. `Ink800 #171B2A` — image placeholders.
5. `White05 / White10 / White15` — fills and hairline borders.

## Accent discipline

`Brand500 #FF7A18` is used for primary buttons, progress, active player status, and key icons. `Brand300 #FFB36B` is the readable link/secondary-accent color on dark surfaces. `Brand200 #FFD4AD` appears on accent chips and the What's New version line. Do not use more accent colors than these.

## Web translation

Use CSS custom properties and `clamp()` for fluid spacing/type. Keep the exact token values; do not approximate with Tailwind palettes. The real app's visual identity depends on near-black surfaces, restrained orange, and photography — not on gradients or decorative shapes.
