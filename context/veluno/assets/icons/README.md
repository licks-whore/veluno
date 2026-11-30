# Icons for the web

| File | Size | Derivation |
|---|---:|---|
| `favicon.png` | 64×64 | Authoritative launcher vector |
| `favicon.ico` | 16/32/48/64 | Same PNG saved as multi-size ICO |
| `apple-touch-icon.png` | 180×180 | Same vector, square |
| `social-square.png` | 1200×1200 | Original launcher icon centered on real splash background `#0A0908` |

No text, badge, device frame, or extra shape was added to the social asset. The icon is not scaled non-uniformly.

Suggested HTML:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:image" content="/social-square.png">
<meta name="theme-color" content="#08090D">
```
