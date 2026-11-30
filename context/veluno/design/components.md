# Components (verified)

Source: `ui/components/Components.kt`, `ui/components/Dropdown.kt`, `ui/components/Skeletons.kt`, `ui/components/ErrorState.kt`, `feature/*`, `update/*`.

## Chips and pills

- **VelunoChip** — full-radius row, 12×6 dp padding; default fill `White05`, border `White10`; accent fill `rgba(255,122,24,0.15)` (`#26FF7A18`), border `rgba(255,122,24,0.33)` (`#55FF7A18`); text `labelMedium`, default `Slate300`, accent `Brand200`.
- **RatingBadge** — full radius, fill `CC08090D`, 8×4 dp padding, 12 dp star in `Brand300`, rating in `labelSmall` white.
- **PrimaryPill** — full-radius Material button, `Brand500` fill, `Ink950` text, 22×12 dp content padding; disabled `Ink700` / `Slate500`.
- **GhostPill** — full-radius outlined button, `White05` fill, `White15` border, white text, same padding.
- **FavoriteBubble** — 34 dp circle, `99000000` fill, heart 18 dp; `Brand400` when saved, `Slate400` otherwise; semantics `Save` / `Remove from saved`.

## Media cards

- Poster box: 2:3 aspect ratio, 16 dp radius, `Ink800` placeholder, 1 dp `White10` border.
- Bottom scrim: 72 dp vertical transparent → `99000000`.
- TV card adds top-start `SERIES` tag: `labelSmall`, `Slate200`, 6 dp radius, `B308090D` fill.
- Rating badge bottom-start; title below in `titleMedium` white; metadata row uses `labelSmall`.
- Row card widths by width: 140 / 158 / 172 dp. Grid columns: 2 / 3 / 4 / 5 / 6 / 7.

## Section header

Title `titleLarge` white, optional subtitle `labelMedium` `Slate500`, optional action `View all` in `Brand300` with pill clipping and 8×4 dp padding. Some headings include literal emoji (`🔥`, `📺`, `🏆`) via `spaceEmoji()`.

## Continue Watching card

- 260 dp wide landscape card.
- Episode chip `S1 E1`, remaining-time badge (e.g. `1 hr 5 min left`).
- Title and subtitle beneath; direct `onPlay(playPath)` callback.

## Detail components

- Hero: 520 dp height on compact layouts.
- Poster: 126×189 dp, 16 dp radius.
- Cast portraits: 76 dp circles with `White10` border; role text beneath.
- Episodes: `Episodes`, `6 episodes`, `Season 1`, rows with `66m · 17 Nov 2024` style metadata and synopsis.
- Facts card and `More like this` reuse lower-emphasis surfaces/chips.

## Dialogs and menus

- Dialog `Surface`: 26 dp radius, `Ink900`, 1 dp `White10` border, 24×26 dp padding, 24 dp centered icon badge with 14% `Brand500` fill and 35% border.
- Version pill: release name + optional mandatory marker; note list container `Ink850`, 16 dp radius, bullet in `Brand300`.
- Dropdown menus: `Ink850`, fixed max height 240 dp, vertically scrollable, selected row tinted `rgba(255,122,24,0.10)`.
- Settings card: title + subtitle + rows; privacy copy uses `bodyMedium` / `bodySmall`.

## States

- **Skeleton:** `ShimmerBox` uses a 900 ms linear tween reversed indefinitely; alpha animation, no shape movement.
- **Empty:** `EmptyState` with `SearchOff` icon, title and message.
- **Error:** `ErrorState` with message and retry action; Browse uses `No titles match these filters.` for empty results.
- **Player error:** `Playback failed` plus explanatory copy and retry/other-title actions.

## Navigation shell

- Bottom pill: `Color(0xE60D0F16)`, 90% opaque Ink900, floating above content; selected item gets `rgba(255,122,24,0.15)` circle.
- Landscape/≥840 dp: 64 dp rail with the same four destinations.
- Player route hides shell nav; mini-player adds 60 dp clearance.
