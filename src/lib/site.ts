/**
 * Single source of truth for product facts and official links.
 *
 * Everything here was checked against the DynamicDesk repository
 * (README, release 1.1.0 and the C# source) — see README.md → "Verified facts".
 */

/** Production origin. Also referenced in index.html, public/sitemap.xml and public/robots.txt.
 *  Change it everywhere at once with:  node scripts/prerender.mjs --site-url=https://example.com/ */
export const SITE_URL = "https://dynamicdesk.owsam22.com/";

/** Current release, as returned by /releases/latest. Update when a new version ships. */
export const VERSION = "1.1.0";

/** Asset name documented in the README and attached to the 1.1.0 release. */
export const ASSET_NAME = "DynamicDesk-windows-x64.zip";

export const WALLPAPER_URL = "https://owsam22.github.io/pixel-engineer-live-wallpaper/";

export const LINKS = {
  download: "https://github.com/owsam22/dynamic-wallpaper-engine/releases/latest",
  repo: "https://github.com/owsam22/dynamic-wallpaper-engine",
  releases: "https://github.com/owsam22/dynamic-wallpaper-engine/releases",
  issues: "https://github.com/owsam22/dynamic-wallpaper-engine/issues",
  wallpaper: WALLPAPER_URL,
  devGithub: "https://github.com/owsam22",
  portfolio: "https://portfolio.owsam22.com/",
  website: "https://owsam22.com/",
  contact: "mailto:contact@owsam22.com",
  webview2: "https://developer.microsoft.com/microsoft-edge/webview2/",
} as const;

export const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "live-demo", label: "Live Demo" },
  { id: "installation", label: "Installation" },
  { id: "faq", label: "FAQ" },
] as const;

export type PowerMode = "ac" | "battery";

export type FeatureIcon =
  | "bolt"
  | "globe"
  | "image"
  | "tray"
  | "sliders"
  | "flask"
  | "playpause"
  | "fullscreen";

export const FEATURES: { icon: FeatureIcon; title: string; body: string }[] = [
  {
    icon: "bolt",
    title: "Power-aware wallpaper switching",
    body: "Automatically changes wallpaper mode when your PC moves between AC power and battery.",
  },
  {
    icon: "globe",
    title: "Interactive HTML wallpapers",
    body: "Runs web-based wallpapers on your desktop, rendered with Microsoft Edge WebView2.",
  },
  {
    icon: "image",
    title: "Static wallpaper support",
    body: "Pick an image to use as your background whenever the PC is in battery mode.",
  },
  {
    icon: "tray",
    title: "System tray integration",
    body: "Lives in the Windows notification area. Open it, control it or exit it from the tray icon.",
  },
  {
    icon: "sliders",
    title: "Custom wallpaper configuration",
    body: "You choose both wallpapers: a web link or local file for live mode, and your own image for static mode.",
  },
  {
    icon: "flask",
    title: "Power simulation",
    body: "Test AC and battery behavior with the simulation options, without unplugging anything.",
  },
  {
    icon: "playpause",
    title: "Automation controls",
    body: "Pause or resume automatic switching, and manually reapply the current mode when you need to.",
  },
  {
    icon: "fullscreen",
    title: "Fullscreen awareness",
    body: "Detects fullscreen applications and can pause the live wallpaper while one is in the foreground.",
  },
];
