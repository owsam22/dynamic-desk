import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import type { PowerMode } from "@/lib/site";

const LOOP_SRC = "/images/pixel-engineer-live-wallpaper-loop.webp";

/**
 * Illustrative Windows-style desktop.
 *
 * - The wallpaper is a real browser capture of Pixel Engineer (still inlined via CSS,
 *   optional looping capture lazy-loaded as an enhancement).
 * - The taskbar, icons and tray are drawn in HTML/CSS — this is not an app screenshot.
 * - Tooltip text mirrors the format used by the app's tray icon.
 */
export function Desktop({
  mode,
  loop = false,
  paused = false,
  tip = true,
  label,
  className,
}: {
  mode: PowerMode;
  /** Lazy-load the looping wallpaper capture (skipped for reduced motion / data saver). */
  loop?: boolean;
  /** Drop the looping capture while the mock-up is off screen. */
  paused?: boolean;
  tip?: boolean;
  label: string;
  className?: string;
}) {
  const live = mode === "ac";
  const [loopSrc, setLoopSrc] = useState<string | null>(null);
  const [loopReady, setLoopReady] = useState(false);
  const [loopOn, setLoopOn] = useState(false);
  const [time, setTime] = useState("10:24 AM");

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  // Fetch the looping capture only after the page has finished loading.
  useEffect(() => {
    if (!loop) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Not worth ~375 kB on a phone-sized preview: small screens keep the still capture.
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;

    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => setLoopSrc(LOOP_SRC), 900);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
    };
  }, [loop]);

  // Like the app itself: no live content while it isn't needed. The animated image is
  // unmounted in the battery state (after the cross-fade) and while off screen.
  useEffect(() => {
    if (live && !paused) {
      setLoopOn(true);
      return;
    }
    const id = window.setTimeout(() => setLoopOn(false), 950);
    return () => window.clearTimeout(id);
  }, [live, paused]);

  return (
    <div className={cn("desk", className)} role="img" aria-label={label}>
      <div aria-hidden="true">
        {/* Battery state: the user's static image */}
        <div className="desk-layer wall-static" />

        {/* AC state: live HTML wallpaper */}
        <div className="desk-layer wall-live" style={{ opacity: live ? 1 : 0 }}>
          {loopSrc && loopOn && (
            <img
              src={loopSrc}
              alt=""
              decoding="async"
              onLoad={() => setLoopReady(true)}
              onError={() => setLoopSrc(null)}
              className={cn("desk-loop transition-opacity duration-700", loopReady ? "opacity-100" : "opacity-0")}
            />
          )}
        </div>

        {/* Desktop shortcuts: signals "this is the desktop", not an app window */}
        <div className="desk-icons">
          <div className="desk-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M6 8h12l-1.2 12H7.2L6 8Z" fill="#dfe7ee" fillOpacity=".92" />
              <path d="M4.5 7.5h15M9.5 5h5" stroke="#f5f8fa" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            Recycle Bin
          </div>
          <div className="desk-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="3" y="5" width="18" height="12" rx="1.5" fill="#4aa8e0" />
              <rect x="4.5" y="6.5" width="15" height="9" rx=".6" fill="#bfe6fb" />
              <path d="M9 20h6M12 17v3" stroke="#e8eef2" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            This PC
          </div>
          <div className="desk-icon">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M3 7.5a2 2 0 0 1 2-2h4l2 2.2h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5Z" fill="#e9b949" />
              <path d="M3 10.5h18V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6.5Z" fill="#f6d272" />
            </svg>
            Projects
          </div>
        </div>

        {/* Tray tooltip, same wording format as the app's tray icon */}
        {tip && (
          <div className="desk-tip">
            <strong className="font-semibold">Dynamic Desk [{live ? "Live" : "Static"}]</strong>
            <br />
            {live ? "Power: AC Connected" : "Power: On Battery"}
          </div>
        )}

        <div className="desk-taskbar">
          <span className="desk-start">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="desk-search" />
          <span className="desk-app" />
          <span className="desk-app" />
          <span className="desk-app" />
          <span className="desk-app" />

          <div className="desk-tray">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="m6 15 6-6 6 6" />
            </svg>
            <span className={cn("desk-dd icon-dd", live ? "text-volt" : "text-ember")} />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M2.5 9.5a14 14 0 0 1 19 0M6 13a9 9 0 0 1 12 0M9.5 16.5a4 4 0 0 1 5 0" />
            </svg>
            {live ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0V7ZM12 17v5" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="2" y="7" width="17" height="10" rx="2" />
                <path d="M22 11v2M6 10.5v3M9.5 10.5v3" />
              </svg>
            )}
            <span className="tabular-nums">{time}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
