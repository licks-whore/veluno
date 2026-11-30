# Screenshot index

31 genuine PNGs captured from the running Veluno debug app on a headless Android 15 emulator. No mockups, stock images, or synthesized UI.

## `app/`

| File | State |
|---|---|
| `cold-start-splash.png` | `#0A0908` splash with circular Veluno mark captured during force-stop/relaunch |
| `home-hero.png` | Home hero carousel with featured movie chips, overview, and Play/Details/save actions |
| `home-content-rows.png` | Home feed rows: Trending Movies, India’s Top Movies, View all, save bubbles |
| `home-continue-watching.png` | Continue Watching rail with episode label and remaining-time badge |
| `home-landscape-nav-rail.png` | Landscape layout with left navigation rail (Home/Search/Saved/Settings) |
| `detail-movie-coming-soon.png` | Movie detail for Avengers: Doomsday with `COMING SOON`, overview, cast start |
| `detail-tv-top.png` | TV detail hero and metadata for Dune: Prophecy |
| `player-tv-playing.png` | Real Media3 playback surface for Dune: Prophecy S1:E1 |

## `features/`

| File | State |
|---|---|
| `search-suggestions.png` | Search field with typed query and live discovery/suggestion rows |
| `search-results.png` | Search results for a real catalogue query |
| `search-empty.png` | `Nothing matched "zzzzqqqqnotarealtitle".` under discovery rows |
| `browse-movies.png` | Browse Movies grid with filter chips and live results |
| `detail-tv-cast.png` | Cast list with character roles |
| `detail-tv-episodes.png` | Season selector and episode rows with runtime/date/synopsis |
| `library-favorites-empty.png` | Empty favorites state with local-only privacy copy |
| `library-favorites.png` | Saved titles after using the real heart action |
| `library-history.png` | Watch history after playback |

## `settings/`

| File | State |
|---|---|
| `settings-top.png` | Video quality card and dropdown |
| `settings-mid.png` | Language and Subtitles cards |
| `settings-bottom-version.png` | Privacy card and version/update row |
| `settings-quality-dropdown.png` | Expanded quality choices |

## `dialogs/`

| File | State |
|---|---|
| `notification-permission.png` | Android runtime notification permission dialog |
| `dialog-clear-history.png` | Clear-history confirmation dialog |
| `dialog-update-unavailable.png` | Real `Update error` dialog in the debug build |

## `interactions/`

| File | State |
|---|---|
| `browse-sort-menu.png` | Sort dropdown: Most popular / Highest rated / Newest |
| `browse-genre-menu.png` | Genre dropdown: All, Action, Adventure, Animation, Comedy, Crime, Documentary, Drama… |
| `browse-year-menu.png` | Year dropdown opened from the filter container |
| `player-error.png` | Real `Playback failed` state with server/language lists |
| `player-controls-overlay.png` | Player controls overlay during playback |
| `player-settings-sheet.png` | Audio language and server/rendition settings sheet |
| `mini-player.png` | Floating mini-player over the app shell after leaving full player |

## Validation

All files are 8-bit RGB/RGBA PNGs. Portrait frames are 1080×1920; `home-landscape-nav-rail.png` is 1920×1080. Total: 31 files.
