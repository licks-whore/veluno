# Source map

Every design/product/technical claim in this package traces to one of these files in `/workspaces/workspace`. Counts: **85 Kotlin files** in `app/src/main/java`, **14 files** in `app/src/main/res`.

## Shell and architecture

| File | What it proves |
|---|---|
| `app/src/main/java/com/veluno/app/VelunoApp.kt` | Start.io init once, AdRepository init, shortcut publisher |
| `MainActivity.kt` | Compose host, splash, orientation/insets, PiP/mini-player lifecycle |
| `Navigation.kt` | Routes, pill nav/rail, transitions, player route behavior |
| `IMPLEMENTATION_AUDIT.md` | Cross-check of architecture/feature provenance |

## Design system

| File | What it proves |
|---|---|
| `ui/theme/Theme.kt` | Exact colors, typography, breakpoints, radial backdrop, nav padding |
| `res/values/colors.xml` | XML mirrors: `#08090D`, `#0D0F16`, `#FF7A18`, `#0A0908` |
| `res/values/themes.xml` | Splash theme, 200 ms animated icon, `#0A0908` |
| `ui/components/Components.kt` | Chips, pills, cards, ratings, favorites, section headers, states |
| `ui/components/Dropdown.kt` | Dropdown behavior |
| `ui/components/Skeletons.kt` | 900 ms reversed shimmer |
| `ui/components/ErrorState.kt`, `EmptyState` usage | Error/empty visual language |
| `ui/components/VelunoAsyncImage.kt` | Coil loading and logo fallback |
| `ui/components/VelunoLogo.kt` | Unused in-app blue-tile logo definition |
| `ui/components/TextFormatting.kt`, `Modifiers.kt` | `spaceEmoji`, shared modifiers |

## Screens

| File | What it proves |
|---|---|
| `feature/home/HomeScreen.kt` | Hero carousel 6.5 s, Continue Watching 260 dp, genre tiles, live feed sections |
| `feature/search/SearchScreen.kt` | Discovery rows, suggestions, empty messages |
| `feature/browse/BrowseScreen.kt` | Filters, grid, infinite scroll, empty/error states |
| `feature/detail/DetailScreen.kt` | 520 dp hero, 126×189 poster, 76 dp cast, episodes, coming-soon |
| `feature/library/LibraryScreen.kt` | Favorites/History tabs, local-only copy, clear-history dialog |
| `feature/settings/SettingsScreen.kt` | Quality/language/subtitles/privacy cards, version row host |

## Data

| File | What it proves |
|---|---|
| `data/remote/NxshaApi.kt` | Hosts, endpoints, headers, manifest byte cap |
| `data/remote/DetailExtractor.kt` | SSR HTML detail extraction, og:image fallback |
| `data/remote/dto/Dtos.kt` | Wire DTO fields |
| `data/mapper/Mappers.kt` | DTO → domain mapping |
| `data/repository/VelunoRepository.kt`, `LibraryRepository.kt` | Repository behavior, local favorites/history |
| `domain/model/Models.kt`, `DateUtils.kt`, `PlaybackLanguage.kt` | Media model, upcoming logic, language model |
| `core/database/LibraryDatabase.kt` | Room store |
| `core/preferences/SettingsRepository.kt` | DataStore preferences |
| `core/network/*` | HTTP, DNS/DoH, retry, codec helpers |

## Player

| File | What it proves |
|---|---|
| `player/PlayerScreen.kt` | Controls overlay, settings sheet content, feedback labels |
| `player/PlaybackController.kt` | Source/detail/language/server resolution, progress recording |
| `player/PlaybackGestures.kt` | Zoom 1–4×, hold 2× after 420 ms, brightness/volume drags |
| `player/PlayerSettings.kt`, `PlaybackTrackSelection.kt`, `VideoAspect.kt` | Settings model and track/aspect behavior |
| `player/MiniPlayer.kt`, `Pip.kt`, `PlaybackService.kt` | Mini-player, PiP, background service |
| `player/PlaybackFailure.kt`, `PlayerFeedbackOverlay.kt` | Error and feedback surfaces |

## Updates

| File | What it proves |
|---|---|
| `update/UpdateConfig.kt` | Build-time config, intervals, snooze/cache retention, debug isolation |
| `update/UpdateManifest.kt` | Schema, validation limits, URL policy |
| `update/UpdateEndpointValidator` (same file) | HTTPS/host/userinfo/fragment/.apk enforcement |
| `update/UpdateRepository.kt` | Check flow, channel check, release-note memory, What's New transition |
| `update/UpdatePreferences.kt` | DataStore keys and install transition logic |
| `update/UpdateDownloadManager.kt`, `UpdateApkCachePolicy.kt` | Download, verify, cache policy |
| `update/UpdateViewModel.kt` | State machine and user actions |
| `update/UpdateHost.kt` | Activity-scoped dialogs and install launchers |
| `update/UpdateDialog.kt`, `WhatsNewDialog.kt` | Modal surfaces and copy |
| `update/UpdateSettingsSection.kt` | Version row, status strings, action descriptions |

## Ads and shortcuts

| File | What it proves |
|---|---|
| `ads/config/AdsConfig.kt`, `ads/manager/StartIoAdManager.kt` | Init/enabled flags, test ads |
| `ads/components/StartIoBanner.kt`, `NativeAdCard.kt`, `AdInsertion.kt` | Banner/native placements |
| `ads/model/AdPlacement.kt`, `ads/repository/AdRepository.kt` | Placement policy |
| `shortcuts/ContinueWatchingShortcutPublisher.kt`, `DynamicShortcutManager.kt` | Dynamic launcher shortcut |

## Build/branding

| File | What it proves |
|---|---|
| `app/build.gradle.kts` | Versions, ids, update/ads build config, release signing via env |
| `gradle/libs.versions.toml` | Dependency versions |
| `AndroidManifest.xml` | Theme, permissions, PiP config |
| `res/drawable/ic_veluno_launcher.xml` | Authoritative icon vector |
| `res/drawable/ic_veluno_bg.xml`, `ic_veluno_fg.xml` | Adaptive icon split |
| `res/drawable/ic_splash_logo.xml` | Splash mark |
| `res/mipmap-anydpi-v26/ic_launcher.xml` | Adaptive mapping |
