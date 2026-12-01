import { useState } from "react";
import { cn } from "@/utils/cn";
import { BatteryIcon, PlugIcon } from "./Icons";
import { Container, Eyebrow, h2Class, leadClass } from "./Primitives";

const PLUGGED = ["Live HTML wallpaper active.", "Interactive web-based content.", "Dynamic desktop experience."];
const BATTERY = [
  "Static wallpaper selected.",
  "Live wallpaper no longer needed, so it is switched off for battery mode.",
  "Automatic power-state switching — nothing to do by hand.",
];

export function Overview() {
  const [pos, setPos] = useState(50);

  return (
    <section id="overview" className="border-t border-white/[0.07] py-20 lg:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="reveal lg:col-span-6">
            <Eyebrow index="01">Overview</Eyebrow>
            <h2 className={cn(h2Class, "mt-6")}>Live wallpapers shouldn&rsquo;t have to run all the time.</h2>
          </div>
          <div className="reveal space-y-5 lg:col-span-5 lg:col-start-8 lg:pt-11">
            <p className={leadClass}>
              Live wallpapers make a desktop more engaging. They also keep rendering animation and web content for as
              long as they are active, and on a laptop that is away from its charger you may not want that running
              continuously.
            </p>
            <p className={leadClass}>
              DynamicDesk is the automatic alternative: a power-aware wallpaper manager for Windows that watches your
              power state and changes wallpaper mode for you, instead of asking you to switch wallpapers manually every
              time you unplug.
            </p>
          </div>
        </div>

        {/* ---------- Before / after ---------- */}
        <figure className="reveal mt-14">
          <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-[10px] border border-white/10 sm:aspect-[16/9]">
            <div className="wall-static absolute inset-0" />
            <div className="wall-live absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }} />

            <span
              className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-[6px] bg-ink/85 px-2.5 py-1.5 text-xs font-medium text-volt transition-opacity duration-200 sm:left-4 sm:top-4 sm:text-[0.82rem]"
              style={{ opacity: pos > 26 ? 1 : 0 }}
            >
              <PlugIcon size={14} />
              Plugged in<span className="hidden text-mist sm:inline"> · Live HTML wallpaper</span>
            </span>
            <span
              className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-[6px] bg-ink/85 px-2.5 py-1.5 text-xs font-medium text-ember transition-opacity duration-200 sm:right-4 sm:top-4 sm:text-[0.82rem]"
              style={{ opacity: pos < 74 ? 1 : 0 }}
            >
              <BatteryIcon size={14} />
              On battery<span className="hidden text-mist sm:inline"> · Static wallpaper</span>
            </span>

            <input
              type="range"
              min={0}
              max={100}
              step={1}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Compare the plugged-in live wallpaper with the battery static wallpaper"
              aria-valuetext={`${pos}% live wallpaper, ${100 - pos}% static wallpaper`}
              className="compare-range absolute inset-0 z-10 h-full w-full"
            />
            <div className="compare-handle pointer-events-none absolute inset-y-0 w-px bg-white/85" style={{ left: `${pos}%` }}>
              <span className="compare-knob absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/70 bg-ink/90 text-paper">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
                </svg>
              </span>
            </div>
          </div>
          <figcaption className="mt-3 text-[0.82rem] text-dim">
            Drag the divider, or focus it and use the arrow keys. Left: Pixel Engineer, a real capture of the live
            wallpaper. Right: an example static photo.
          </figcaption>
        </figure>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:gap-16">
          <div className="reveal border-t-2 border-volt/70 pt-6">
            <h3 className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-paper">
              <PlugIcon size={19} className="text-volt" />
              When plugged in
            </h3>
            <ul className="mt-4 space-y-2.5 text-[1rem] leading-relaxed text-mist">
              {PLUGGED.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.68em] h-1 w-1 shrink-0 rounded-full bg-volt" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal border-t-2 border-ember/70 pt-6">
            <h3 className="flex items-center gap-2.5 text-[1.15rem] font-semibold text-paper">
              <BatteryIcon size={19} className="text-ember" />
              When running on battery
            </h3>
            <ul className="mt-4 space-y-2.5 text-[1rem] leading-relaxed text-mist">
              {BATTERY.map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.68em] h-1 w-1 shrink-0 rounded-full bg-ember" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 max-w-[46rem] text-[0.86rem] leading-[1.65] text-dim">
          A note on expectations: DynamicDesk changes which wallpaper mode is active. It does not publish battery-life
          benchmarks or promise a specific saving — actual power use depends on your hardware and on the wallpaper you
          choose to run.
        </p>
      </Container>
    </section>
  );
}
