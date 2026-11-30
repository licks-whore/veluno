# Player facts

Source: `player/` package (11 files), `feature/detail/DetailScreen.kt`, `feature/home/HomeScreen.kt`.

## Stack and lifecycle

- AndroidX Media3 / ExoPlayer 1.8.0.
- `PlaybackService` keeps playback alive; `PlayerViewModel` and `PlaybackController` own state and source resolution.
- Player route hides shell navigation. Back navigation reveals a floating mini-player; PiP is available from controls.
- Playback progress is recorded to Room and shown as Continue Watching.

## Real controls observed

- Top bar: back arrow, title, metadata line.
- Bottom: scrubber/seek bar, `Rewind 10 seconds`, play/pause, skip forward, fullscreen toggle, settings, aspect-ratio cycle, PiP.
- Settings sheet tabs/groups observed: `Audio language` (`All languages`, `Hindi · 1`), `Servers` (e.g. `Nitro - [Multi-Lang]`, `Mahalala - [Multi-Lang]`, `Multi-bill-[Multi-Lang]`, `AwsPly-[Multi-Lang]`, `Citadel`, `CastVid`) with quality labels like `HD/SD/FHD` and `Auto`.
- Episode affordance: `Next Episode`, `Skip Intro →`.
- Touch lock has its own content description.

## Gestures

From `PlaybackGestures.kt`:

- `MIN_ZOOM=1f`, `MAX_ZOOM=4f`; pinch keeps centroid fixed and clamps offset.
- `HOLD_SPEED=2f`, `HOLD_TRIGGER_MS=420L`; hold-to-speed-up never persists.
- `volumeFromDrag()` and `brightnessFromDrag()` map vertical drag across view height to clamped ranges.
- Additional gestures in `PlayerScreen.kt` include drag-to-seek preview with commit/cancel, double-tap skip, and touch lock.

## Error state

Observed real error UI:

> Playback failed  
> This video couldn't be played right now. Try again, or pick something else to watch.

Logcat during verification showed Media3 `ExoPlaybackException: Source error`; this is an upstream stream availability issue in the headless emulator, not a simulated design state.

## Screenshots

- Playing surface: [`../screenshots/app/player-tv-playing.png`](../screenshots/app/player-tv-playing.png)
- Controls: [`../screenshots/interactions/player-controls-overlay.png`](../screenshots/interactions/player-controls-overlay.png)
- Settings sheet: [`../screenshots/interactions/player-settings-sheet.png`](../screenshots/interactions/player-settings-sheet.png)
- Error: [`../screenshots/interactions/player-error.png`](../screenshots/interactions/player-error.png)
- Mini-player: [`../screenshots/interactions/mini-player.png`](../screenshots/interactions/mini-player.png)

## Website boundary

Do not embed a player, tease “watch instantly on web”, or reuse stream-server names as marketing copy. The site can describe the existence of playback controls factually.
