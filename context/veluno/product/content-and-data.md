# Content and data

## Live upstream

Source: `app/src/main/java/com/veluno/app/data/remote/NxshaApi.kt`.

| Endpoint | Purpose |
|---|---|
| `https://nxsha.space/api/home-feed?tabKey={home|movies|tv|anime}&country={ISO2}` | Slider + ordered feed sections + discovery catalogs |
| `https://nxsha.space/api/media?...` | Search, browse, filters, pagination |
| `https://nxsha.space/api/search-suggestions?q=` | Type-ahead suggestions |
| `https://nxsha.space/api/introdb?imdb_id=&is_movie=` | Intro/recap/outro timestamps |
| `https://fk.nxsha.xyz/api/v1/wxdb/3/tv/{tmdbId}/season/{n}` | Episode lists |
| `https://nxsha.space/...` (detail SSR HTML) | Detail/player props extracted by `DetailExtractor.kt` |

Browser-like headers are required by the upstream: `accept`, Chrome 131 user agent, and `referer: https://nxsha.space/`.

The app also contains an adaptive DNS / DoH layer under `core/network/` for stream host resolution. It is runtime infrastructure, not website content.

## Observed live feed

A direct fetch of `home-feed?tabKey=home&country=IN` during verification returned `geo: { country: IN, name: India }`, five slider items, fetched sections, and discovery catalogs. Real observed titles include:

- Avengers: Doomsday (2026, upcoming, `Dec 16, 2026`)
- The Hunger Games: Sunrise on the Reaping (2026, rating 7.7)
- The Odyssey (2026, rating 8.0)
- Spider-Man: Brand New Day (2026)
- Dune: Prophecy (TV, 2024) and episode `The Hidden Hand`

Live content changes; the website must treat these as captured examples, not a permanent catalogue.

## Model fields

`domain/model/Models.kt` defines `MediaItem` with: `id`, `mediaType` (`movie|tv|person`), `title`, `date`, `year`, `rating`, `description`, `poster`, `backdrop`, `genres`, `duration`, `seasons`, `episodeCount`. Derived values: `mediaKey = "<wire>-<id>"` and `isUpcoming` from release date.

DTOs in `data/remote/dto/Dtos.kt` add `genreIds`, discovery catalogs (`movieGenres`, `tvGenres`, `languages`), section display mode (`poster`), and episode records.

## Artwork

- The app bundles **no** poster/backdrop files. Every `poster`/`backdrop` is a remote URL, usually `https://image.tmdb.org/t/p/w500/...` and `.../w1280/...`.
- `VelunoAsyncImage.kt` uses Coil; missing/failed artwork falls back to the real Veluno mark, not initials.
- Two real sample images from the live feed are included in [`../assets/images/`](../assets/images/) for reference. Verify redistribution rights before using them publicly.

## Ads

- Start.io SDK is initialized once in `VelunoApp.kt`.
- `ads/` contains banner and native-card placement logic (`AdPlacement`, `AdRepository`, frequency/failure policies).
- Debug build used test ads; production release disables test ads.
- The website should not reproduce ad units or imply that ads are part of the web experience.

## What must not be inferred

- The app does not publish a website API, public JSON catalogue, pricing, account system, or official web streaming endpoint.
- Remote playback links discovered at runtime are not stable assets and must not be hard-coded into the site.
