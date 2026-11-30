# Architecture

Source: all 85 Kotlin files under `app/src/main/java`, with `IMPLEMENTATION_AUDIT.md` cross-checked.

## Application shell

- `VelunoApp.kt` (`@HiltAndroidApp`) initializes Start.io once, initializes `AdRepository`, and starts `ContinueWatchingShortcutPublisher`.
- `MainActivity.kt` owns the Compose host, splash install, orientation handling, PiP/mini-player lifecycle, and system UI insets.
- `Navigation.kt` owns the NavHost, routes, responsive shell, and transition specs.

## Layers

| Layer | Packages | Responsibility |
|---|---|---|
| UI theme/components | `ui/theme`, `ui/components` | tokens, backdrop, cards, chips, pills, states, images, logo |
| Feature screens | `feature/home`, `search`, `browse`, `detail`, `library`, `settings` | Compose screens + ViewModels |
| Player | `player` | Media3 controller, service, gestures, settings sheet, PiP, mini-player |
| Domain | `domain/model` | `MediaItem`, `MediaType`, date/upcoming logic, playback language |
| Data | `data/remote`, `data/repository`, `data/mapper` | nxsha API, DTOs, detail HTML extraction, repositories |
| Core | `core/network`, `core/database`, `core/preferences`, `core/util` | DNS/DoH, HTTP client, Room, DataStore, formatting |
| Ads | `ads` | Start.io init, banners/native cards, placement/frequency/failure policies |
| Updates | `update` | manifest parsing/validation, download/verify/install, dialogs, settings row |
| Shortcuts | `shortcuts` | dynamic Continue Watching launcher shortcut |

## Data flow

1. `NxshaApi` fetches live JSON/HTML with browser-like headers.
2. DTOs map through `data/mapper/Mappers.kt` into `domain/model.MediaItem`.
3. Repositories combine remote catalogue data with Room favorites/history and DataStore preferences.
4. ViewModels expose state to Compose screens.
5. Playback paths are passed to `PlayerViewModel`/`PlaybackController`; progress is recorded back to Room.

## Persistence

- Room: favorites and history (`core/database/LibraryDatabase.kt`).
- DataStore `SettingsRepository`: quality, language, subtitles.
- DataStore `veluno_updates`: last check, installed version, acknowledged version, release notes, snooze, cached update metadata.

## Lifecycle safety

- Update dialogs/download/install are hosted at activity scope and tied to Compose launchers.
- Player survives navigation; shell nav is hidden on the player route.
- `DisposableEffect`/`LifecycleEventObserver` are used for foreground refresh in updater and player-related components.

## What this means for the website

The site is a static presentation layer. It must not reimplement the app's data pipeline, playback, Room storage, update installer, or ad SDK.
