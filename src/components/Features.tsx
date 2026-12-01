import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { FEATURES, type FeatureIcon } from "@/lib/site";
import {
  BoltIcon,
  ChevronRightIcon,
  FlaskIcon,
  FullscreenIcon,
  GlobeIcon,
  ImageIcon,
  PlayPauseIcon,
  SlidersIcon,
  TrayIcon,
} from "./Icons";
import { Container, Eyebrow, h2Class, leadClass } from "./Primitives";

const ICONS: Record<FeatureIcon, ReactNode> = {
  bolt: <BoltIcon size={22} />,
  globe: <GlobeIcon size={22} />,
  image: <ImageIcon size={22} />,
  tray: <TrayIcon size={22} />,
  sliders: <SlidersIcon size={22} />,
  flask: <FlaskIcon size={22} />,
  playpause: <PlayPauseIcon size={22} />,
  fullscreen: <FullscreenIcon size={22} />,
};

/** Tray menu illustration. Labels are the ones defined in the app (UI/MainForm.cs). */
function TrayMenu() {
  const item = "flex h-8 items-center justify-between rounded-[4px] px-3";
  return (
    <div
      role="img"
      aria-label="Illustration of the DynamicDesk tray menu with the items: Open DynamicDesk, a status line reading Mode: Live, Power: AC Connected, Settings and Options, Reapply Current Mode, Pause Automation, Simulation Override, Open Logs Folder, and Exit."
      className="w-full max-w-[17.5rem] rounded-[9px] border border-white/[0.13] bg-[#24282c] p-1.5 text-[0.82rem] text-[#eceff1] shadow-[0_24px_50px_-24px_rgb(0_0_0/0.9)]"
    >
      <div aria-hidden="true">
        <div className={cn(item, "font-semibold")}>Open DynamicDesk</div>
        <div className="my-1 h-px bg-white/10" />
        <div className={cn(item, "text-[0.76rem] text-[#9aa3ab]")}>Mode: Live | Power: AC Connected</div>
        <div className="my-1 h-px bg-white/10" />
        <div className={item}>Settings &amp; Options&hellip;</div>
        <div className={item}>Reapply Current Mode</div>
        <div className={cn(item, "bg-white/[0.07]")}>Pause Automation</div>
        <div className="my-1 h-px bg-white/10" />
        <div className={item}>
          Simulation Override
          <ChevronRightIcon size={14} />
        </div>
        <div className="my-1 h-px bg-white/10" />
        <div className={item}>Open Logs Folder</div>
        <div className="my-1 h-px bg-white/10" />
        <div className={item}>Exit</div>
      </div>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="border-t border-white/[0.07] py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-28">
              <Eyebrow index="03">Features</Eyebrow>
              <h2 className={cn(h2Class, "mt-6")}>What DynamicDesk does.</h2>
              <p className={cn(leadClass, "mt-5")}>
                Eight capabilities, all present in the current release. No galleries, schedules or extras you
                didn&rsquo;t ask for — just the right wallpaper mode for the current power state.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="grid sm:grid-cols-2 sm:gap-x-10">
              {FEATURES.map((f) => (
                <li key={f.title} className="reveal grid grid-cols-[2.4rem_1fr] border-t border-white/10 py-6">
                  <span className="mt-0.5 text-volt">{ICONS[f.icon]}</span>
                  <div>
                    <h3 className="text-[1.04rem] font-semibold tracking-[-0.005em] text-paper">{f.title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-[1.6] text-fog">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <figure className="reveal mt-4 grid items-start gap-8 border-t border-white/10 pt-10 sm:grid-cols-[17.5rem_1fr] sm:gap-10">
              <TrayMenu />
              <div>
                <h3 className="text-[1.2rem] font-semibold tracking-[-0.01em] text-paper">One tray icon, every control.</h3>
                <p className="mt-2.5 text-[0.98rem] leading-[1.65] text-fog">
                  Right-click the DynamicDesk icon near the Windows clock to reach everything. Double-clicking the icon
                  opens the main window.
                </p>
                <dl className="mt-5 space-y-3 text-[0.93rem] leading-[1.55]">
                  <div className="grid gap-x-4 sm:grid-cols-[11.5rem_1fr]">
                    <dt className="font-medium text-paper">Reapply Current Mode</dt>
                    <dd className="text-fog">Applies the wallpaper for the current power state again.</dd>
                  </div>
                  <div className="grid gap-x-4 sm:grid-cols-[11.5rem_1fr]">
                    <dt className="font-medium text-paper">Pause / Resume Automation</dt>
                    <dd className="text-fog">Stops automatic switching until you turn it back on.</dd>
                  </div>
                  <div className="grid gap-x-4 sm:grid-cols-[11.5rem_1fr]">
                    <dt className="font-medium text-paper">Simulation Override</dt>
                    <dd className="text-fog">Simulates AC or battery power so you can test switching.</dd>
                  </div>
                  <div className="grid gap-x-4 sm:grid-cols-[11.5rem_1fr]">
                    <dt className="font-medium text-paper">Open Logs Folder</dt>
                    <dd className="text-fog">Opens the application logs, useful when reporting a problem.</dd>
                  </div>
                </dl>
                <figcaption className="mt-5 text-[0.82rem] text-dim">
                  Menu labels match the current release. The styling is an illustration, not a screenshot.
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}
