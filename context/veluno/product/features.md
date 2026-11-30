# Features (verified)

Every feature below is implemented in the Android source and/or observed in the running app. No feature has been inferred from marketing material.

## Discovery

- **Home hero carousel** — featured titles with `Featured movie` / `Featured series` chips, rating, year, description, and `Play` / `Details` / save actions. Auto-advances every `6_500` ms (`feature/home/HomeScreen.kt:334-337`).
- **Section rows** — live feed sections rendered with a shared `FeedSection`; observed headings include `🔥 Trending Movies`, `🔥 India’s Top Movies`, `📺 Trending TV Shows`, `📺 Latest TV Shows`, `🏆 Top Rated Movies`. `View all` opens Browse.
- **Continue Watching** — local history cards with episode label, progress remaining, and direct playback (`feature/home/HomeScreen.kt`, `data/repository/LibraryRepository.kt`).
- **Browse genres** — first 12 movie genres from the live discovery catalog, numbered `01`–`12`, two columns on compact widths and four on wider layouts.

## Search

- **Live suggestions** — `GET /api/search-suggestions?q=` overlay while typing (`data/remote/NxshaApi.kt`).
- **Discovery rows before query** — `Top Rated Movies`, `Top Rated TV Shows`, `Movies`, `TV Shows`.
- **Results** — same `MediaCard` language as Home; empty results show `Nothing matched "<query>".`
- **Upcoming titles** — detail shows `COMING SOON` and playback is blocked (`domain/model/Models.kt`).

Source: `feature/search/SearchScreen.kt`, `ui/components/Components.kt`.

## Browse

- Grid of live catalogue results using responsive columns from `mediaGridColumns(width)`.
- Filters: sort (`Most popular`, `Highest rated`, `Newest`), genre, language, year, and `Reset`.
- Infinite scroll sentinel loads more when the last visible index is within six items of the end.
- Loading shimmer, error+retry, and `Nothing here` / `No titles match these filters.` states.

Source: `feature/browse/BrowseScreen.kt`.

## Detail

- 520 dp hero on compact widths, poster block (`126 × 189` in the reference layout), rating/year/duration/season metadata.
- Genre chips, `Save`, `Overview`, `Top cast` with circular portraits, facts card, and `More like this`.
- TV detail adds `Episodes`, season selector, episode rows with runtime/date and descriptions, and per-episode playback.
- Coming-soon titles show `COMING SOON` instead of a play action.

Source: `feature/detail/DetailScreen.kt`. Observed screenshots: [`../screenshots/app/detail-movie-coming-soon.png`](../screenshots/app/detail-movie-coming-soon.png), [`../screenshots/features/detail-tv-episodes.png`](../screenshots/features/detail-tv-episodes.png).

## Library

- Tabs: `Favorites (n)` and `History (n)`.
- Empty favorites: `No favorites yet` / `Save titles from anywhere in the app with the heart button.` / `Browse the catalog`.
- History records progress and can be cleared with a confirmation dialog.
- Save/unsave is available from cards, hero, and detail via a heart bubble labeled `Save` or `Remove from saved`.

Source: `feature/library/LibraryScreen.kt`, `ui/components/Components.kt`.

## Settings

- Cards for **Video quality**, **Language**, **Subtitles**, **Privacy**, and an untitled version/update row.
- Quality choices include `Auto`, `480p`, `720p`, `1080p` (labels sourced from the app's dropdown; helper: “Auto uses adaptive streaming…”).
- Default language and default subtitle language selectors; subtitles toggle is on by default in the observed build.
- Privacy copy is device-local storage plus third-party ad disclosure.
- Version row uses the live app icon, `Veluno`, `Version 1.0.0-debug`, and one contextual action icon.

Source: `feature/settings/SettingsScreen.kt`, `update/UpdateSettingsSection.kt`.

## Player

- Media3 playback with server selection, audio-language selection, quality/rendition choices, and subtitle controls.
- Gestures: drag-to-seek preview, double-tap skip, hold-to-2× after `420` ms, pinch zoom `1f–4f`, brightness/volume vertical drags, touch lock.
- Controls include `Rewind 10 seconds`, `Skip Intro →`, next-episode affordance, fullscreen/fullscreen-exit, aspect-ratio cycling, PiP, and settings.
- Failure state: `Playback failed` / “This video couldn't be played right now. Try again, or pick something else to watch.”
- Mini-player and PiP keep playback alive while navigating; the shell nav is hidden on the player route.

Source: `player/` package, especially `PlayerScreen.kt`, `PlaybackGestures.kt`, `MiniPlayer.kt`, `Pip.kt`.

## Updates and ads

- In-app updater polls a public manifest on a 30-minute release interval, verifies SHA-256 before install, and exposes states in the version row and a single dialog.
- Start.io banner/native ads are integrated across Home/Search/Detail placements; the tested debug build uses test ads. Documented, not a site feature.

Source: `update/`, `ads/`, `VelunoApp.kt`.
