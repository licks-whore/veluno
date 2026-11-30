# Typography (exact)

Source: `ui/theme/Theme.kt` `VelunoTypography`. Font family is **system `FontFamily.SansSerif` for every style**. No font files exist in `app/src/main/res`.

| Style | Weight | Font size | Line height | Letter spacing |
|---|---:|---:|---:|---:|
| displayLarge | Black / 900 | 52sp | 56sp | −1.5sp |
| headlineLarge | ExtraBold / 800 | 36sp | 42sp | −0.8sp |
| headlineMedium | Bold / 700 | 28sp | 34sp | −0.4sp |
| headlineSmall | Bold / 700 | 24sp | 30sp | −0.3sp |
| titleLarge | Bold / 700 | 20sp | 26sp | — |
| titleMedium | SemiBold / 600 | 16sp | 22sp | — |
| titleSmall | SemiBold / 600 | 14sp | 20sp | — |
| bodyLarge | Normal / 400 | 16sp | 25sp | — |
| bodyMedium | Normal / 400 | 14sp | 21sp | — |
| bodySmall | Normal / 400 | 12sp | 18sp | — |
| labelLarge | SemiBold / 600 | 14sp | 18sp | — |
| labelMedium | Medium / 500 | 12sp | 16sp | — |
| labelSmall | Bold / 700 | 10sp | 14sp | 1.2sp |

## Usage observed

- `displayLarge`: not used on captured core screens but defined for the largest display moment.
- `headlineLarge`: Browse title.
- `headlineSmall`: dialog titles.
- `titleLarge`: section headers (`🔥 Trending Movies`), version row `Veluno`.
- `titleMedium`: media card titles, setting row titles.
- `bodyLarge`: hero overview.
- `bodyMedium`: subtitles, dialog messages, privacy copy.
- `bodySmall`: helpers and caveats.
- `labelSmall`: `SERIES` tag, `S1 E1`, numbered genre tiles, rating badge.
- `labelMedium`: chips, metadata, `View all`, status lines.

## Web implementation guidance

- Use a system stack; do not ship a webfont trying to imitate it.
- Convert `sp` to CSS `rem`/`px` proportionally; preserve weights and line-height ratios.
- Negative tracking should be modest and only on large headings; `labelSmall` tracking is positive and intentional.
- Never substitute a condensed or serif face for the Veluno V/logo area.
