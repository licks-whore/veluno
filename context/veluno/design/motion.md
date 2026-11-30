# Motion (verified + web rules)

## Real Android motion

| Behavior | Source value |
|---|---|
| Home hero auto-advance | `delay(6_500)` ms, then `pagerState.animateScrollToPage(...)` |
| Route enter | `slideInVertically(tween(220)) { it / 12 } + fadeIn(tween(180))` |
| Route exit | `fadeOut(tween(120))` |
| Route pop enter | `fadeIn(tween(150))` |
| Route pop exit | `slideOutVertically(tween(200)) { it / 8 } + fadeOut(tween(150))` |
| Player controls | `fadeIn(tween(150))`, `fadeOut(tween(200))` |
| Several content visibility changes | `fadeIn(tween(150))`, `fadeOut(tween(100))` |
| Shimmer | `infiniteRepeatable(tween(900, LinearEasing), RepeatMode.Reverse)` |
| Splash animated icon | `windowSplashScreenAnimationDuration = 200` ms |
| Hold-to-speed-up | engages after `420` ms on the right side, 2×, non-persistent |
| Pinch zoom | clamped `1f–4f` |
| Update status text | `AnimatedContent` crossfade-like transition |
| Dialogs | `animateContentSize()` as states change |

## Gestures observed in code

- Drag-to-seek preview lives with `PlayerScreen` state and commits/cancels on release/cancel.
- Brightness and volume vertical drags use the full view height and clamp to `[0,1]` / `[0.01,1]`.
- Pinch keeps the centroid fixed and clamps translation to visible overflow.
- Touch lock state is exposed through control content descriptions.

## Website translation

- Echo timing, not literal device mechanics: 120–220 ms for discrete state changes; 900 ms only for subtle shimmer while loading.
- Pinned scroll acts must be reversible and never trap the user.
- Provide an explicit pause control for hero auto-advance and pause when the page/tab is hidden.
- `prefers-reduced-motion: reduce`:
  - disable autoplay and all transform/parallax sequences;
  - render all acts in static document order;
  - replace shimmer with a stable placeholder;
  - do not smooth-scroll;
  - keep the logo static.
- Do not animate `hover` only; focus and touch must expose the same affordance.
- Avoid large blurred layers and continuous backdrop-filter effects; they hurt low-power devices.

## Suggested web tokens

```css
--motion-fast: 150ms;
--motion-base: 220ms;
--motion-slow: 400ms;
--shimmer: 900ms;
--hero-dwell: 6500ms;
```
