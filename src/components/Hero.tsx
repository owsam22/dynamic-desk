import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { LINKS, VERSION, type PowerMode } from "@/lib/site";
import { BatteryIcon, GitHubIcon, PauseIcon, PlayIcon, PlugIcon } from "./Icons";
import { Container, DownloadLink, GhostLink } from "./Primitives";
import { Desktop } from "./Desktop";

const AC_MS = 7200;
const BATTERY_MS = 4600;

export function Hero() {
  const [mode, setMode] = useState<PowerMode>("ac");
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);

  // Never auto-play for people who asked for less motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visible) return;
    const id = window.setTimeout(
      () => setMode((m) => (m === "ac" ? "battery" : "ac")),
      mode === "ac" ? AC_MS : BATTERY_MS,
    );
    return () => window.clearTimeout(id);
  }, [auto, visible, mode]);

  const pick = (m: PowerMode) => {
    setAuto(false);
    setMode(m);
  };

  const live = mode === "ac";

  return (
    <section id="top" className="sky relative overflow-hidden pb-16 pt-10 sm:pt-12 lg:pb-24 lg:pt-12">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-fog sm:mb-6">
              Power-aware live wallpaper manager for Windows
            </p>
            <h1 className="text-[clamp(2.55rem,6.6vw,5.3rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-paper">
              <span className="block">Your wallpaper.</span>{" "}
              <span className="block">Your power state.</span>{" "}
              <span className="block text-volt">Automatically.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[34rem] text-[1.1rem] leading-[1.6] text-mist text-pretty">
              Bring your desktop to life with interactive HTML wallpapers. DynamicDesk automatically switches to static
              backgrounds when your PC runs on battery.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <DownloadLink className="max-sm:w-full" />
              <GhostLink href={LINKS.repo} className="max-sm:w-full">
                <GitHubIcon size={17} />
                Explore on GitHub
              </GhostLink>
            </div>
            <p className="mt-4 text-sm text-fog">Windows 64-bit · Version {VERSION} · Free to download</p>
          </div>
        </div>

        {/* ---------- Desktop preview ---------- */}
        <div ref={stageRef} className="mt-11 lg:mt-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3 rounded-t-[10px] border border-b-0 border-white/10 bg-coal px-3 py-2.5 sm:px-4">
            <span className="hidden font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dim md:inline">
              Power state · demo
            </span>

            <div
              role="group"
              aria-label="Preview a power state. Demo only — this does not affect your PC."
              className="inline-flex rounded-[7px] border border-white/10 bg-ink p-0.5"
            >
              <button
                type="button"
                aria-pressed={live}
                onClick={() => pick("ac")}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-[5px] px-3 text-sm font-medium transition-colors duration-200",
                  live ? "bg-volt/[0.14] text-volt" : "text-fog hover:text-paper",
                )}
              >
                <PlugIcon size={16} />
                Plugged in
              </button>
              <button
                type="button"
                aria-pressed={!live}
                onClick={() => pick("battery")}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-[5px] px-3 text-sm font-medium transition-colors duration-200",
                  !live ? "bg-ember/[0.14] text-ember" : "text-fog hover:text-paper",
                )}
              >
                <BatteryIcon size={16} />
                On battery
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAuto((v) => !v)}
              aria-label={auto ? "Pause the automatic demo" : "Play the automatic demo"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[7px] border border-white/10 text-fog transition-colors duration-200 hover:border-white/30 hover:text-paper"
            >
              {auto ? <PauseIcon size={15} /> : <PlayIcon size={15} />}
            </button>

            <p
              className="flex items-center gap-2.5 text-sm text-mist sm:ml-auto"
              aria-live={auto ? "off" : "polite"}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full transition-colors duration-500",
                  live ? "pulse-dot bg-volt" : "bg-ember",
                )}
              />
              {live ? "Live HTML wallpaper active" : "Static wallpaper applied"}
            </p>
          </div>

          <Desktop
            mode={mode}
            loop
            paused={!visible}
            className="rounded-b-[10px] border border-white/10 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)]"
            label={
              live
                ? "Illustration of a Windows desktop on AC power: the Pixel Engineer live wallpaper runs behind the desktop icons and taskbar, with the DynamicDesk icon in the system tray."
                : "Illustration of a Windows desktop on battery power: a static landscape photo is shown as the wallpaper, with the DynamicDesk icon in the system tray."
            }
          />

          <p className="mt-4 max-w-[60rem] text-[0.82rem] leading-[1.6] text-dim">
            Illustrative desktop. The wallpaper footage is a real browser capture of the Pixel Engineer live wallpaper;
            the static image stands in for a photo of your choice. The switch above is a demo — this website cannot read
            or change your computer&rsquo;s power state.
          </p>
        </div>
      </Container>
    </section>
  );
}
