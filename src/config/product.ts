/**
 * Central product configuration — the single place that holds every fact, every copy
 * string and the download setup. Updating the APK (version, URL, size, notes) means
 * editing THIS file only.
 *
 * Every value is traceable to the research package in `context/veluno/`
 * (product/*.md, technical/*.md, references/exact-copy.md, screenshots). Nothing is
 * invented; values that do not exist yet are `null` and the UI adapts honestly.
 */

import { asset } from './assets';

export const product = {
  name: 'Veluno',
  /** One-line identity, used in the nav and the footer. */
  tagline: 'A dark-only Android client for browsing a live movie and TV catalogue.',
  /** Longer statement for meta description / OG. */
  description:
    'Veluno is a dark-only Android app for browsing a live movie and TV catalogue: a featured carousel, discovery rows, filtered browsing, deep title details and Media3 playback. No account — favorites and history stay on your device.',
  /** Where the catalogue data comes from (credited in the footer). */
  catalogueSource: 'nxsha.space',

  /**
   * ── DOWNLOAD CONFIGURATION ─────────────────────────────────────────────────
   * The download action is real only when `apkUrl` points at the signed,
   * published release APK (or a verified official download endpoint).
   *
   * Until then it stays `null`: every Download APK button renders as an honest,
   * disabled action with a visible "not published yet" status — never a fake
   * download, and never a link to a debug build.
   *
   * To ship a release, set:
   *   apkUrl:          'https://<host>/veluno/releases/stable/veluno-1.0.0.apk'
   *   apkSizeMB:       24.6,                    // actual APK size, or null
   *   releaseNotesUrl: 'https://<host>/veluno/releases/stable/notes' // or null
   * and bump `version` / `versionCode` to match the signed build.
   */
  download: {
    apkUrl: null as string | null,
    apkSizeMB: null as number | null,
    releaseNotesUrl: null as string | null,
    /** Release configuration from the app's build (product/distribution.md). */
    version: '1.0.0',
    versionCode: 1,
    /** The only build ever observed locally was the debug artifact — never linked. */
    debugVersionObserved: '1.0.0-debug',
    androidMin: '8.0', // minSdk 26
    androidTargetSdk: 36,
    channel: 'stable' as const,
    updateCheckMinutes: 30,
  },
} as const;

export const downloadReady = product.download.apkUrl !== null && product.download.apkUrl.startsWith('https://');

/** Compatibility string shown next to the download action. */
export const androidRequirement = `Android ${product.download.androidMin} and newer`;

/** Primary navigation — five anchors, always including the download action. */
export const navLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#features', label: 'Features' },
  { href: '#screens', label: 'On screen' },
  { href: '#install', label: 'Install' },
] as const;

export interface Feature {
  id: string;
  index: string;
  title: string;
  lede: string;
  body: string;
  /** small factual footnotes shown as chips under the copy */
  points: string[];
  media: { frame?: string; frag?: string; alt: string };
}

/**
 * The five real capability groups, in storytelling order. Every claim traces to
 * product/features.md, technical/player.md, technical/api-and-data.md or the
 * screenshots referenced in `media`.
 */
export const features: Feature[] = [
  {
    id: 'catalogue',
    index: '01',
    title: 'A catalogue that is actually live',
    lede: 'One screen, the whole moving feed.',
    body:
      'Veluno reads a live catalogue and keeps it moving: a featured carousel that turns over every 6.5 seconds, then discovery rows — Trending Movies, India’s Top Movies, Trending TV Shows, Latest TV Shows, Top Rated. What you see is what the service is serving right now, not a stale cache of marketing pages.',
    points: ['Featured carousel · 6.5 s turns', 'Five discovery rows', 'Live feed'],
    media: { frame: asset('/media/screens/home-rows.webp'), frag: asset('/media/frags/filters.webp'), alt: 'Veluno Home screen showing featured titles and discovery rows' },
  },
  {
    id: 'search',
    index: '02',
    title: 'Find it before you finish typing',
    lede: 'Suggestions as you type. Filters that mean it.',
    body:
      'Type-ahead suggestions appear while you are still spelling the title. The browse screen narrows the live catalogue with genre, year and language filters and sorts by popularity, rating or recency — the same controls, whether you arrive from search or from a row.',
    points: ['Type-ahead suggestions', 'Genre · year · language filters', 'Three sort orders'],
    media: { frame: asset('/media/screens/search-suggestions.webp'), frag: asset('/media/frags/suggest.webp'), alt: 'Search suggestions listing Dune titles while typing' },
  },
  {
    id: 'details',
    index: '03',
    title: 'Everything about a title, one screen deep',
    lede: 'Overview, cast, seasons, episodes.',
    body:
      'A title opens onto its full page: overview, top cast, and for series a season picker with every episode’s number, name, runtime and date. Coming-soon titles carry their release date instead of a play button, so nothing pretends to be available before it is.',
    points: ['Seasons & episode lists', 'Top cast', 'Honest coming-soon state'],
    media: { frame: asset('/media/screens/detail-tv.webp'), frag: asset('/media/frags/episodes.webp'), alt: 'Series detail screen with season one episode list' },
  },
  {
    id: 'playback',
    index: '04',
    title: 'Playback that behaves like a player, not a webview',
    lede: 'Media3 at the core.',
    body:
      'Playback runs on Media3: adaptive streaming by default, with a manual quality picker from 144p to 720p that is remembered without being forced onto the next title. Choose an audio language, pick among available sources, skip the intro, hop to the next episode — and control the picture with drag-to-seek preview, hold-for-2× and pinch-to-zoom from 1× to 4×.',
    points: ['Adaptive Auto quality', 'Audio language & source pickers', 'Drag-to-seek · hold-2× · pinch 1–4×'],
    media: { frame: asset('/media/screens/player.webp'), frag: asset('/media/frags/sources.webp'), alt: 'Player screen showing source and quality pickers during playback' },
  },
  {
    id: 'library',
    index: '05',
    title: 'Your library is nobody else’s',
    lede: 'On the device. That is the whole story.',
    body:
      'Favorites and watch history are stored only on this device — there is no account to create, nothing to sync, nothing to leak. Continue watching picks up exactly where you stopped, down to the episode and the minute, and disappears the moment you clear it.',
    points: ['No account', 'History & favorites on-device', 'Continue watching, episode-accurate'],
    media: { frame: asset('/media/screens/library.webp'), frag: asset('/media/frags/cw.webp'), alt: 'Library screen with local favorites and continue watching card' },
  },
];

/** The horizontal "on screen" gallery — authentic captures with plain captions. */
export const gallery = [
  { src: asset('/media/screens/splash.webp'), alt: 'Veluno cold start: the splash mark on a black screen', caption: 'Cold start' },
  { src: asset('/media/screens/home-hero.webp'), alt: 'Home screen with the featured Avengers title and action buttons', caption: 'Featured first' },
  { src: asset('/media/screens/home-rows.webp'), alt: 'Home discovery rows: trending movies and TV shows', caption: 'Discovery rows' },
  { src: asset('/media/screens/detail-tv.webp'), alt: 'Series detail screen with overview and cast', caption: 'Title details' },
  { src: asset('/media/screens/player.webp'), alt: 'Player screen during playback with controls overlay', caption: 'Media3 playback' },
  { src: asset('/media/screens/library.webp'), alt: 'Library screen with saved favorites', caption: 'Local library' },
  { src: asset('/media/screens/settings.webp'), alt: 'Settings screen with quality, language and subtitle options', caption: 'Plain settings' },
  { src: asset('/media/screens/landscape-rail.webp'), alt: 'Landscape orientation with a compact navigation rail at the side', caption: 'Built for landscape' },
] as const;

/** Installation guidance — the five steps Android actually asks of a sideload. */
export const installSteps = [
  {
    title: 'Download the APK',
    body: 'Tap the Download APK action on this page. The file lands in your Downloads folder like any other download.',
  },
  {
    title: 'Open the file',
    body: 'Open the notification or find the .apk file in your Files app and tap it.',
  },
  {
    title: 'Allow the source',
    body: 'Android will ask whether to let your browser or Files app install apps. Choose Allow for that source — it is a one-time permission you can revoke later in Settings → Apps → Special access.',
  },
  {
    title: 'Confirm the install',
    body: 'Review the install prompt and confirm. Android shows the permissions the app requests; Veluno needs storage and network access to do its job.',
  },
  {
    title: 'Launch it',
    body: 'Open Veluno from your launcher. The catalogue loads right away — the interface is already dark, there is nothing to sign into.',
  },
] as const;

/**
 * Trust notes under the download action. Each line is a documented behaviour of
 * the shipping configuration — not a marketing claim.
 */
export const trustNotes = [
  { title: 'Signed release only', body: 'The download points at one signed APK. Development builds are never published here.' },
  { title: 'Verified updates', body: `The in-app updater checks every ${product.download.updateCheckMinutes} minutes over HTTPS-only transport and validates each download's SHA-256 digest before installing it.` },
  { title: 'Local by design', body: 'Watch history, saved titles and preferences are stored only on your device.' },
  { title: 'Ad-supported, disclosed', body: 'Ads are provided by a third party, which may use device information to deliver and measure ads.' },
] as const;

export const seo = {
  title: `${product.name} — the dark-only Android movie catalogue client`,
  siteName: product.name,
  themeColor: '#08090D',
} as const;

export type Product = typeof product;
