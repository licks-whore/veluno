# Accessibility and performance notes

## Observed Android semantics

- Compose icons use `contentDescription` such as `Save`, `Remove from saved`, `Veluno app icon`, `Back`, `Play`, `Rewind 10 seconds`, touch-lock state, and update action descriptions in `UpdateSettingsSection.actionDescription()`.
- Settings switch uses `Role.Switch`, `toggleable`, and `semantics(mergeDescendants = true)`.
- Rating badges and decorative icons pass `contentDescription = null` where appropriate.
- Dialogs set `dismissOnClickOutside = false`; mandatory update dialog also blocks back dismissal.
- Content reserves stable navigation/cutout/gesture insets through `navBottomContentPadding()`, not fixed guesses.
- Text uses system serif-free font and defined line heights; no custom font loading cost.

## Performance patterns in the app

- Lazy lists/grids for rows and browse; keys are stable (`mediaKey`, section key).
- Images are loaded by Coil with placeholders/fallbacks; remote URLs are not bundled.
- Media grid reloads on filter changes; infinite scroll sentinel triggers near the end.
- Shimmer is alpha-only, not layout-shifting.
- Update manifest/download work runs off-main with bounded sizes and cached verification.

## Website requirements derived from this

- Semantic HTML first: headings, lists, buttons, links, dialogs with correct roles.
- Visible focus ring using `Brand300`; skip link to main content.
- Minimum 44×44 CSS px interactive targets; do not hide actions behind hover.
- `prefers-reduced-motion` static mode for all spatial/scroll effects.
- Any carousel-like behavior must pause on focus, hover, tab hidden, or explicit control.
- Use `aspect-ratio` and explicit image dimensions to avoid layout shift.
- Lazy-load below-fold imagery; preload only the favicon/critical CSS.
- No custom fonts; system stack preserves identity and avoids network cost.
- Keep JS budget small; Astro islands only where interaction is essential.
- Decorative glows/marks that duplicate text should be `aria-hidden="true"`.
- Provide real `alt` text for artwork that conveys title information; decorative duplicated art can use empty alt.

## Contrast guidance

Use `White`/`Slate200` on `Ink950`/`Ink900`; use `Brand300` for smaller link/status text. Avoid `Brand500` as small text on Ink surfaces; reserve it for fills, progress, and large accents. Error text uses `Error #FF6B6B`.
