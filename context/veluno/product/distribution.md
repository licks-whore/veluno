# Distribution and update truth

## APKs

- Debug APK observed locally: `/workspaces/workspace/app/build/outputs/apk/debug/app-debug.apk`, installed as `com.veluno.app.debug`, version `1.0.0-debug`.
- This is a **development artifact** and must never be the public download.
- No signed release APK was present in the inspected workspace.
- Signing is configured through environment/Gradle secrets at release build time; no keys or passwords are included in this context package.

## Production release configuration

From `app/build.gradle.kts`:

- Default production manifest: `https://abhishek-vision.github.io/veluno/updates/stable/update.json`
- Expected host is derived from that manifest URL.
- Channel: `stable` (lower-case, `^[a-z][a-z0-9-]{0,23}$`).
- Release check interval: 30 minutes.
- Release builds always require HTTPS and ignore local HTTP overrides.
- Production can override the manifest with `-Pveluno.releaseUpdateManifestUrl=...` or `VELUNO_UPDATE_MANIFEST_URL`.

**Verification result (2026-11-30):** direct `curl` of the default manifest URL returned GitHub Pages “Site not found”. Therefore no verified production APK URL exists in this context. Do not fabricate one.

## Manifest schema

`update/UpdateManifest.kt` defines:

```json
{
  "versionCode": 1,
  "versionName": "1.0.0",
  "minimumVersionCode": 1,
  "channel": "stable",
  "mandatory": false,
  "releaseNotes": ["..."],
  "apkUrl": "https://<expected-host>/...apk",
  "sha256": "<64 hex characters>",
  "publishedAt": "2026-11-30"
}
```

Notes:

- `releaseNotes` is canonical; legacy `changelog` is accepted.
- Max manifest size 16,000 chars; max 24 notes; max 300 chars per note.
- `versionName` must match `^\d+\.\d+\.\d+(?:[-+][A-Za-z0-9.\-]+)?$`.
- `minimumVersionCode` must be `0..versionCode`.
- `publishedAt` must be an ISO-like date/date-time.
- `apkUrl` must use HTTPS, the expected host, no userinfo/fragment, and end in `.apk`.
- Debug builds only allow local HTTP when explicitly configured with a local manifest and `UPDATE_ALLOW_LOCAL_HTTP=true`.

## Updater UI states

`UpdateSettingsSection.statusLine()` produces: `Checking for updates…`, `Update available`, `Required update available`, `Downloading update N%`, `Verifying update…`, `Ready to install`, `Opening installer…`, `You're up to date`, `Could not check for updates`, `Check for updates`, and error strings.

`UpdateDialog.kt` renders a single surface for available/download/verified/error states with a version pill and release notes. `UpdateHost.kt` owns lifecycle-safe permission/install launchers.

## Debug isolation

Debug builds default to `UPDATE_ENABLED=false` unless a debug/local manifest is explicitly configured. Tapping the update action in the observed build produced the real, honest dialog:

> Update error  
> Update checks are unavailable in this debug build.  
> Close / Retry

Screenshot: [`../screenshots/dialogs/dialog-update-unavailable.png`](../screenshots/dialogs/dialog-update-unavailable.png).

## Website policy

- Do not link the debug APK.
- Do not show a download button until a real signed release APK and matching manifest are published.
- If showing release metadata, show only verified fields and link the manifest only when it resolves.
- Never ship signing material or private configuration.
