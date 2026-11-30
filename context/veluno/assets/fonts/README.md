# Fonts

No font files are bundled with the Android app.

`VelunoTypography` in `ui/theme/Theme.kt` sets `FontFamily.SansSerif` for every text style. `app/src/main/res` contains no `font/` directory.

For the website:

- use a system UI font stack;
- do not ship or emulate a custom brand typeface;
- preserve the exact weights, sizes, line heights, and tracking documented in [`../../design/typography.md`](../../design/typography.md).
