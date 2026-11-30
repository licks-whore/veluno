# Product overview

## What Veluno is

Veluno is a dark-only Android app for browsing a live movie and television catalogue. It is a catalogue client, not a streaming service operated by the app itself: media metadata comes from `nxsha.space`, artwork comes from remote image URLs, and playback targets are discovered at runtime.

The app's own identity is deliberately spare: ink-black surfaces, one orange accent, system typography, and real poster/backdrop imagery doing most of the visual work.

## Verified identity

| Item | Value | Source |
|---|---|---|
| Application id | `com.veluno.app` | `app/build.gradle.kts` |
| Debug application id | `com.veluno.app.debug` | `app/build.gradle.kts` |
| Version observed | `1.0.0-debug` | Settings screen, `app/build.gradle.kts` |
| versionCode | `1` | `app/build.gradle.kts` |
| minSdk / targetSdk / compileSdk | 26 / 36 / 36 | `app/build.gradle.kts` |
| UI toolkit | Jetpack Compose + Material3 | `ui/theme/Theme.kt` |
| Language | Kotlin | all `app/src/main/java` |
| DI / storage | Hilt, Room, DataStore | `VelunoApp.kt`, `core/database/`, `core/preferences/` |
| Imaging | Coil | `ui/components/VelunoAsyncImage.kt` |
| Player | AndroidX Media3 1.8.0 | `player/` package |
| Ads | Start.io 5.5.1 | `ads/` package, `VelunoApp.kt` |
| Update channel | `stable` by default | `update/UpdateConfig.kt` |

## Navigation truth

Graph source: `Navigation.kt`.

- Primary destinations: `home`, `search`, `saved`, `settings`.
- Secondary destinations: `grid/{type}` (Browse, pushed over the current screen), `detail/{mediaType}/{id}`, `player`.
- The floating bottom pill is used in portrait; a 64 dp rail is used when `width > height || width >= 840f`.
- The player hides the shell navigation and can present PiP and a mini-player.
- Route transitions: enter `slideInVertically(tween(220)) { it / 12 } + fadeIn(tween(180))`; exit `fadeOut(tween(120))`; pop enter `fadeIn(tween(150))`; pop exit `slideOutVertically(tween(200)) { it / 8 } + fadeOut(tween(150))`.

## Local-first data

- Favorites and watch history are stored on-device via Room (`core/database/LibraryDatabase.kt`, `data/repository/LibraryRepository.kt`).
- Settings and update bookkeeping are stored in DataStore (`core/preferences/SettingsRepository.kt`, `update/UpdatePreferences.kt`).
- Settings copy states: “Your watch history, saved titles and preferences are stored only on this device.”
- Third-party ads are disclosed separately in the same Privacy card.

## What is not present

- No account, login, subscription, purchase, or cloud sync.
- No web player.
- No bundled poster/backdrop assets.
- No custom font.
- No light theme.
- No About or Contact screen.

## Screenshot coverage

31 genuine PNG captures cover: splash, Home hero, Home rows, Home continue-watching, landscape rail, movie and TV detail, player states, search suggestions/results/empty, browse filters, library states, settings and dropdowns, system permission dialog, clear-history dialog, update-unavailable dialog, and interactive menus. See [`../screenshots/INDEX.md`](../screenshots/INDEX.md).
