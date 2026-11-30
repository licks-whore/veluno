# Gradients (exact)

## App backdrop

Source: `VelunoBackdrop` in `ui/theme/Theme.kt`.

```css
.veluno-backdrop {
  background:
    radial-gradient(circle 1400px at 1200px 0, rgba(255, 122, 24, 0.20), transparent 100%),
    radial-gradient(circle 1200px at 0 200px, rgba(58, 75, 138, 0.133), transparent 100%),
    #08090D;
}
```

Compose source: `Color(0x33FF7A18)` at center `Offset(1200f, 0f)` radius `1400f`; `Color(0x223A4B8A)` at `Offset(0f, 200f)` radius `1200f`; base `Ink950`.

## Launcher icon gradients

Source: `ic_veluno_launcher.xml`.

| Gradient | Vector coordinates | Stops |
|---|---|---|
| Tile | `start(0,0) → end(512,512)` | `#1F1C19` 0%, `#141210` 50%, `#0A0908` 100% |
| Ring | `start(0,0) → end(512,512)` | `#3B2B20` 0%, `#241A13` 100% |
| V | `start(136,140) → end(316,398)` | `#FFB782` 0%, `#FF7A18` 50%, `#D95800` 100% |

Do not approximate these with CSS `linear-gradient()` angles when exact branding matters. The SVG files in [`../../branding/`](../../branding/) preserve the authoritative coordinates and stop offsets.

## In-app logo gradients

Source: `ui/components/VelunoLogo.kt`.

| Gradient | Compose source | Stops |
|---|---|---|
| Tile | `Brush.linearGradient` across the rounded tile | `#111D38` → `#04050A` |
| V stroke | `start(0,0) → end(canvasWidth, canvasHeight)` | `#FFC06E` → `#ED5200` |

Use [`../../branding/logo/veluno-inapp-logo.svg`](../../branding/logo/veluno-inapp-logo.svg) for exact geometry.

## Player scrims

`PlayerScrimTop = rgba(8,9,13,0.80)`, `PlayerScrimBottom = rgba(8,9,13,0.90)`.

Do not introduce additional gradients beyond these.
