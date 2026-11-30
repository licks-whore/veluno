# API and data details

## HTTP layer

- `core/network/NetworkModule.kt` builds the OkHttp client.
- `core/network/` includes `AdaptiveDns`, `DotDnsResolver`, `ServerDns`, `VelunoDns`, `DnsWire`, `FlightParser`, `ManifestAudioParser`, `TransientRetryInterceptor`, and AES codec support.
- `NxshaApi.defaultHeaders()` sends:
  - `accept: application/json, text/plain, */*`
  - Chrome 131 desktop-like `user-agent`
  - `referer: https://nxsha.space/`

## Endpoints

See [`../product/content-and-data.md`](../product/content-and-data.md) for the endpoint table. Key constraints:

- `home-feed` uses `tabKey` (`home`, `movies`, `tv`, `anime`) and `country`.
- `/api/media` accepts sort, genres, year, language, country, `vote_average.gte`, and pagination parameters verbatim.
- Suggestions endpoint returns an envelope `{ suggestions: [...] }`.
- Episode endpoint is on the separate host `fk.nxsha.xyz`.
- Detail data is scraped from server-rendered HTML by `DetailExtractor.kt`, including hero props and `og:image` fallback.

## Data model details

`MediaItem.mediaKey = "${mediaType.wire}-${id}"` is the identity used by favorites/history. `isUpcoming` is computed from the release date; detail blocks playback and shows `COMING SOON`.

`SectionDto` carries `key`, `contentType`, `display` (`poster`), `funKey`, `queryParams`, `heading`, and `items`. The UI trusts the feed's section order and headings.

## Failure behavior

- API/repositories degrade to empty lists for episode and intro lookups.
- Browse has shimmer while loading, retryable error, and empty state.
- Search shows per-row `Nothing matched "<query>".`
- Player failures are distinct from catalogue failures and show a dedicated error UI.

## Website boundary

The website must not call these endpoints at runtime or MITM them. Use static, verified examples from this package; if live catalog data is ever desired, it must be a separately approved backend with its own terms and caching.
