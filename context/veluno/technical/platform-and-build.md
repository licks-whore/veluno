# Platform and build facts

Source: `app/build.gradle.kts`, `gradle/libs.versions.toml`, `gradle.properties`, `settings.gradle.kts`, `AndroidManifest.xml`.

## Versions

| Item | Value |
|---|---|
| Kotlin | 2.2.21 |
| Android Gradle Plugin | 8.13.2 |
| Compose BOM | 2025.10.01 |
| Media3 | 1.8.0 |
| Start.io SDK | 5.5.1 |
| minSdk | 26 |
| targetSdk / compileSdk | 36 |
| versionName / versionCode | `1.0.0` / `1` |
| Java target | 17 |
| Debug id / version | `com.veluno.app.debug`, `1.0.0-debug` |

## Manifest

- Application label: `Veluno`.
- Theme: `Theme.Veluno.Splash` → `Theme.Veluno.Starting`; splash bg `#0A0908`; animated icon `@drawable/ic_splash_logo`; duration 200 ms.
- `windowLayoutInDisplayCutoutMode="shortEdges"`.
- Runtime notification permission flow observed on first launch.
- Player supports picture-in-picture (source: `player/Pip.kt`, manifest config).

## Build flags

- `startio.appId`, `startio.enabled`, `startio.testAds` may be supplied as Gradle properties.
- Debug defaults to test ads; release always sets `STARTIO_TEST_ADS=false`.
- Update flags: `UPDATE_MANIFEST_URL`, `UPDATE_EXPECTED_HOST`, `UPDATE_CHANNEL`, `UPDATE_CHECK_INTERVAL_MINUTES`, `UPDATE_ALLOW_LOCAL_HTTP`, `UPDATE_ENABLED`.
- Release requires HTTPS manifest and ignores local overrides.
- Debug builds default to `UPDATE_ENABLED=false` unless explicitly given a debug/local manifest.
- Release signing reads secrets from the build environment; no key material is present in the repo or this context package.

## Verification build

The installed debug APK was rebuilt locally with:

```bash
JAVA_HOME=/usr/local/sdkman/candidates/java/21.0.13.0+2-ms \
./gradlew :app:assembleDebug -Pstartio.enabled=false --no-daemon
```

That produced `app/build/outputs/apk/debug/app-debug.apk` (version `1.0.0-debug`) with ads disabled for cleaner screenshots. It is still a debug artifact and is not publishable.

## Hosting docs present in Android repo

`docs/GITHUB_PAGES_APP_ADS.md` and `docs/STARTIO_SETUP.md` describe app-ads.txt/Start.io setup. They do not define a website IA or design.
