import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { BatteryIcon, PlugIcon } from "./Icons";
import { Container, Eyebrow, h2Class } from "./Primitives";

const STEPS = [
  {
    title: "Detect power state.",
    body: "DynamicDesk monitors whether your Windows device is connected to AC power or running on battery.",
  },
  {
    title: "Apply the matching wallpaper.",
    body: "It selects the configured live or static wallpaper according to the detected power state.",
  },
  {
    title: "Stay in the background.",
    body: "DynamicDesk runs through the Windows system tray and handles power-state changes automatically.",
  },
];

function FlowRow({
  tone,
  active,
  icon,
  source,
  result,
  wallClass,
}: {
  tone: "volt" | "ember";
  active: boolean;
  icon: ReactNode;
  source: string;
  result: string;
  wallClass: string;
}) {
  const color = tone === "volt" ? "text-volt" : "text-ember";
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-6 transition-opacity duration-500 sm:gap-6 sm:px-8 sm:py-7",
        active ? "opacity-100" : "opacity-60",
      )}
    >
      <div className="flex w-[6.25rem] shrink-0 items-center gap-2.5 sm:w-48 sm:gap-3.5">
        <span
          className={cn(
            "grid h-9 w-9 shrink-0 place-items-center rounded-full border sm:h-11 sm:w-11",
            color,
            tone === "volt" ? "border-volt/40" : "border-ember/40",
          )}
        >
          {icon}
        </span>
        <span className="text-[0.9rem] font-semibold leading-tight text-paper sm:text-[1.05rem]">{source}</span>
      </div>

      <div className={cn("flex min-w-6 flex-1 items-center gap-2 sm:gap-3", color)} aria-hidden="true">
        <span className={cn("flow flex-1", active && "flow-run")} />
        <span className="icon-dd hidden h-7 w-7 shrink-0 rounded-[6px] sm:block" />
        <span className={cn("flow hidden flex-1 sm:block", active && "flow-run")} />
        <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" className="-ml-1 shrink-0">
          <path d="M0 0l12 7-12 7z" />
        </svg>
      </div>
      <span className="sr-only">leads to</span>

      <div className="flex w-[7.5rem] shrink-0 items-center gap-3.5 sm:w-72">
        <span
          aria-hidden="true"
          className={cn("hidden aspect-[16/9] w-28 shrink-0 rounded-[5px] border border-white/15 sm:block", wallClass)}
        />
        <span className="text-[0.9rem] font-semibold leading-tight text-paper sm:text-[1.05rem]">{result}</span>
      </div>
    </div>
  );
}

export function HowItWorks() {
  // "both" = static diagram (server render, reduced motion). Otherwise the rows take turns.
  const [active, setActive] = useState<"both" | "ac" | "battery">("both");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive("ac");
    const id = window.setInterval(() => setActive((a) => (a === "ac" ? "battery" : "ac")), 3600);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section id="how-it-works" className="border-t border-white/[0.07] py-20 lg:py-28">
      <Container>
        <div className="reveal max-w-[44rem]">
          <Eyebrow index="02">How it works</Eyebrow>
          <h2 className={cn(h2Class, "mt-6")}>One simple idea. Automatic switching.</h2>
        </div>

        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={cn(
                "reveal border-t border-white/10 pt-6 md:pr-10",
                i > 0 && "md:border-l md:border-l-white/10 md:pl-10",
              )}
            >
              <span className="font-mono text-[2.6rem] font-light leading-none text-volt/90" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-5 text-[1.2rem] font-semibold tracking-[-0.01em] text-paper">{s.title}</h3>
              <p className="mt-2.5 text-[0.98rem] leading-[1.65] text-fog">{s.body}</p>
            </li>
          ))}
        </ol>

        <figure className="reveal mt-16">
          <div className="divide-y divide-white/10 rounded-[10px] border border-white/10 bg-coal">
            <FlowRow
              tone="volt"
              active={active !== "battery"}
              icon={<PlugIcon size={19} />}
              source="AC Power"
              result="Live HTML Wallpaper"
              wallClass="wall-live"
            />
            <FlowRow
              tone="ember"
              active={active !== "ac"}
              icon={<BatteryIcon size={19} />}
              source="Battery Power"
              result="Static Wallpaper"
              wallClass="wall-static"
            />
          </div>
          <figcaption className="mt-3 text-[0.82rem] text-dim">
            DynamicDesk sits between your power source and your wallpaper. Power status is checked on a short interval
            that you can adjust in the app&rsquo;s advanced settings, so a switch can take a few seconds to appear.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
