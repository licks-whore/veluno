# Update system

Source: `update/` package (10 files) plus `app/build.gradle.kts`.

## State machine

`UpdateUiState.status` derives:

`IDLE → CHECKING → UP_TO_DATE | UPDATE_AVAILABLE | ERROR`; download adds `DOWNLOADING → VERIFYING → READY_TO_INSTALL → INSTALLING → INSTALLED`, with `INSTALLATION_FAILED` and retry paths.

`statusLine()` strings are exact and listed in [`../product/distribution.md`](../product/distribution.md).

## Flow

1. `UpdateViewModel.init()` reconciles stale APK cache and calls `UpdateRepository.prepareLaunch()`.
2. If no What's New card, automatic `checkForUpdate(force=false)` runs.
3. `UpdateRepository` refuses checks when `UpdateConfig.updatesEnabled` is false (debug default).
4. `UpdateManifestParser.parse()` validates untrusted JSON before use.
5. On an available newer version, `promptVisible` shows `UpdateDialog`; snoozed optional updates stay quiet for 24 h.
6. `UpdateDownloadManager` downloads, verifies SHA-256, and keeps one verified APK for 24 h for retries.
7. Install permission and install launch go through activity-scoped Compose launchers in `UpdateHost`.

## Validation rules

- Manifest ≤16,000 chars; release notes ≤24 entries, ≤300 chars each.
- Version name regex; channel regex; date regex; SHA-256 exactly 64 hex chars.
- URL must match expected host, have no credentials/fragment, use HTTPS (except explicit local debug), and end `.apk` for APK URLs.
- Channel must match the build's channel; stable never silently takes beta.

## Dialogs

- `UpdateDialog` — available update, download progress, verified/install confirmation, recoverable errors. Mandatory updates cannot be dismissed with back/outside.
- `WhatsNewDialog` — shown once after a genuine version upgrade, never on first install. Changelog comes from remembered manifests or a real fallback line.
- `UpdateSettingsSection` — app icon + `Veluno` + version + status + one contextual action icon.

## Verification limitation

- Configured production manifest URL: `https://abhishek-vision.github.io/veluno/updates/stable/update.json`.
- Live check on 2026-11-30: GitHub Pages `Site not found` (404).
- Debug build has updates disabled; explicit tap produced the real `Update error` dialog captured in `../screenshots/dialogs/dialog-update-unavailable.png`.
- No update-available/download/install or What's New screen was reachable, so none was fabricated.

## Website boundary

Never publish the debug APK or a guessed release URL. If a production manifest is supplied later, link only the verified `apkUrl` whose SHA-256 matches a real signed artifact.
