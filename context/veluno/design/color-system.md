# Color system (exact)

Source: `ui/theme/Theme.kt` `VelunoColors`, mirrored in `res/values/colors.xml`.

## Core palette

| Token | Hex/RGBA | Observed use |
|---|---|---|
| Ink950 | `#08090D` | app background, primary pill text |
| Ink900 | `#0D0F16` | cards, dialogs, nav pill base |
| Ink850 | `#121521` | menus, dialog note containers |
| Ink800 | `#171B2A` | image placeholders |
| Ink700 | `#232839` | disabled primary pill |
| Brand200 | `#FFD4AD` | accent chip text, What's New version |
| Brand300 | `#FFB36B` | links, section actions, ratings, status |
| Brand400 | `#FF9540` | active favorite heart |
| Brand500 | `#FF7A18` | primary orange, progress, focus/accent |
| Brand600 | `#E86200` | primaryContainer |
| Slate200 | `#E2E8F0` | body/near-white text |
| Slate300 | `#CBD5E1` | body text, secondary rows |
| Slate400 | `#94A3B8` | metadata, inactive icons |
| Slate500 | `#64748B` | helper text, idle status |
| Slate600 | `#475569` | numbered genre labels |
| White | `#FFFFFF` | headings |
| White05 | `rgba(255,255,255,0.05)` / `#0DFFFFFF` | chip/pill fills |
| White10 | `rgba(255,255,255,0.10)` / `#1AFFFFFF` | borders |
| White15 | `rgba(255,255,255,0.15)` / `#26FFFFFF` | stronger borders |
| White40 | `rgba(255,255,255,0.40)` / `#66FFFFFF` | buffered seek range |
| Black60 | `rgba(0,0,0,0.60)` / `#99000000` | scrims/favorite bubble |
| Error | `#FF6B6B` | errors |
| PlayerScrimTop | `rgba(8,9,13,0.80)` / `#CC08090D` | player top gradient |
| PlayerScrimBottom | `rgba(8,9,13,0.90)` / `#E608090D` | player bottom gradient |
| FeedbackCircle | `rgba(0,0,0,0.60)` / `#99000000` | player feedback |
| Splash bg | `#0A0908` | system splash and social asset background |

## Material3 role mapping

`primary=Brand500`, `onPrimary=Ink950`, `primaryContainer=Brand600`, `secondary=Brand300`, `tertiary=Brand200`, `background=Ink950`, `onBackground=Slate200`, `surface=Ink900`, `onSurface=Slate200`, `surfaceVariant=Ink850`, `onSurfaceVariant=Slate300`, `outline=White15`, `outlineVariant=White10`, `error=Error`, `onError=Ink950`.

## Ambient gradients

`VelunoBackdrop`, in paint order:

```css
background:
  radial-gradient(circle 1400px at 1200px 0, rgba(255, 122, 24, 0.20), transparent 100%),
  radial-gradient(circle 1200px at 0 200px, rgba(58, 75, 138, 0.133), transparent 100%),
  #08090D;
```

These are the only ambient gradients in the app shell. The icon has its own brown/orange linear gradients; the unused in-app logo has blue/orange gradients. Do not introduce new hues.

## CSS custom property draft

```css
:root {
  --ink-950: #08090d;
  --ink-900: #0d0f16;
  --ink-850: #121521;
  --ink-800: #171b2a;
  --ink-700: #232839;
  --brand-200: #ffd4ad;
  --brand-300: #ffb36b;
  --brand-400: #ff9540;
  --brand-500: #ff7a18;
  --brand-600: #e86200;
  --slate-200: #e2e8f0;
  --slate-300: #cbd5e1;
  --slate-400: #94a3b8;
  --slate-500: #64748b;
  --slate-600: #475569;
  --white-05: rgba(255,255,255,.05);
  --white-10: rgba(255,255,255,.10);
  --white-15: rgba(255,255,255,.15);
  --white-40: rgba(255,255,255,.40);
  --error: #ff6b6b;
  --splash: #0a0908;
}
```
