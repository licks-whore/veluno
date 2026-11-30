# Screen-by-screen reference

Screenshot paths are relative to `context/veluno/screenshots/`.

| Screen / state | Verified UI text and behavior | Screenshot |
|---|---|---|
| Cold start splash | `#0A0908` window background, circular Veluno mark, 200 ms splash animation in theme | `app/cold-start-splash.png` |
| Notification permission | Android runtime permission dialog for notifications, triggered on first launch flow | `dialogs/notification-permission.png` |
| Home hero | `Featured movie`, year, `Coming soon`, title, overview, `Play`, `Details`, save/remove favorite | `app/home-hero.png` |
| Home rows | `🔥 Trending Movies`, `🔥 India’s Top Movies`, `View all`, star ratings, save bubbles | `app/home-content-rows.png` |
| Home continue | `Continue watching`, `Pick up where you left off`, `S1 E1`, remaining time | `app/home-continue-watching.png` |
| Home landscape | 64 dp left rail with Home / Search / Saved / Settings; content reflows wider | `app/home-landscape-nav-rail.png` |
| Search discovery | `Search`, `Movies and series`, placeholder `Search movies and TV shows…`, `Top Rated Movies`, `Top Rated TV Shows`, `Movies`, `TV Shows` | `features/search-suggestions.png` (typed state) |
| Search results / empty | Query in field; `Nothing matched "<q>".` under each discovery row when no match | `features/search-results.png`, `features/search-empty.png` |
| Browse Movies | `Browse Movies`, subtitle about genre/year/language filters, sort/genre/language/year chips, `Reset`, 2-column poster grid | `features/browse-movies.png` |
| Browse menus | Sort options, genre list, year list in fixed-height menus on `Ink850` | `interactions/browse-sort-menu.png`, `browse-genre-menu.png`, `browse-year-menu.png` |
| Movie detail | `Movie`, title, date, duration, `COMING SOON`, genres, `Overview`, `Top cast`, `Save` | `app/detail-movie-coming-soon.png` |
| TV detail top/backdrop | Title hero, `Series` metadata, save, overview, cast | `app/detail-tv-top.png` |
| TV detail cast/episodes | Cast role lines, `Episodes`, `6 episodes`, `Season 1`, episode titles + runtime/date + synopsis | `features/detail-tv-cast.png`, `features/detail-tv-episodes.png` |
| Player loading/playing | Real video surface for Dune: Prophecy S1:E1 after a successful stream; no fake poster frame | `app/player-tv-playing.png` |
| Player controls | Top bar/back/title, bottom scrubber, `Rewind 10 seconds`, settings, fullscreen, PiP, aspect | `interactions/player-controls-overlay.png` |
| Player settings sheet | Audio language, Servers, quality/rendition lists | `interactions/player-settings-sheet.png` |
| Player error | `Playback failed`, explanatory copy, retry/other-title action, server/language list | `interactions/player-error.png` |
| Mini-player | Compact floating player above content while navigating | `interactions/mini-player.png` |
| Library favorites empty | `YOUR LIBRARY`, `Saved on this device`, `Favorites (0)`, `History (0)`, `No favorites yet`, `Browse the catalog` | `features/library-favorites-empty.png` |
| Library favorites | Saved titles with poster cards and remove action | `features/library-favorites.png` |
| Library history | Watch history entries with progress metadata | `features/library-history.png` |
| Clear history dialog | Confirmation dialog over Library | `dialogs/dialog-clear-history.png` |
| Settings top | `Video quality`, explanatory helper, dropdown | `settings/settings-top.png` |
| Settings mid | `Language`, `Subtitles`, switch and subtitle-language row | `settings/settings-mid.png` |
| Settings bottom | `Privacy` copy plus `Veluno`, `Version 1.0.0-debug`, update action | `settings/settings-bottom-version.png` |
| Settings dropdown | `Auto`, `480p`, `720p`, `1080p` options | `settings/settings-quality-dropdown.png` |
| Update unavailable dialog | `Update error`, `Update checks are unavailable in this debug build.`, `Close`, `Retry` | `dialogs/dialog-update-unavailable.png` |

## Inaccessible / not captured

- The "What's New" dialog requires a genuine version upgrade with release notes; the installed debug build is versionCode 1 and no production release notes exist. It is implemented in `update/WhatsNewDialog.kt` but was not rendered.
- The full update-available/download/install dialog requires a live production manifest; the configured URL returned 404 and debug builds are isolated from the production channel. Implemented in `update/UpdateDialog.kt`, not captured.
- Browse grid loading skeleton and error state depend on upstream failure; not captured.
- Cold-start network-error screen depends on feed failure; not captured.
