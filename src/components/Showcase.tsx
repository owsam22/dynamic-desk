import { useEffect, useRef, useState } from "react";
import { cn } from "@/utils/cn";
import { WALLPAPER_URL } from "@/lib/site";
import { ArrowUpRightIcon, PlayIcon, StopIcon } from "./Icons";
import { Container, CopyButton, Ext, Eyebrow, h2Class, leadClass } from "./Primitives";

type Status = "idle" | "loading" | "ready" | "failed";

/** If the frame hasn't reported a load after this long, show the fallback instead of a blank box. */
const LOAD_TIMEOUT_MS = 12_000;

/**
 * An <iframe> fires "load" even when the browser shows its own error page, so check that the
 * wallpaper is reachable before embedding it. Falls back to an opaque request if CORS is refused.
 */
async function wallpaperReachable(): Promise<boolean> {
  try {
    const res = await fetch(WALLPAPER_URL, { cache: "no-store" });
    return res.ok;
  } catch {
    try {
      await fetch(WALLPAPER_URL, { mode: "no-cors", cache: "no-store" });
      return true;
    } catch {
      return false;
    }
  }
}

export function Showcase() {
  const [status, setStatus] = useState<Status>("idle");
  const [frame, setFrame] = useState(false);
  const [posterOk, setPosterOk] = useState(true);
  const timer = useRef<number | undefined>(undefined);
  const attempt = useRef(0);

  useEffect(
    () => () => {
      attempt.current++;
      window.clearTimeout(timer.current);
    },
    [],
  );

  const load = async () => {
    const id = ++attempt.current;
    setStatus("loading");
    const ok = await wallpaperReachable();
    if (attempt.current !== id) return; // stopped or retried in the meantime
    if (!ok) {
      setStatus("failed");
      return;
    }
    setFrame(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (attempt.current !== id) return;
      setFrame(false);
      setStatus("failed");
    }, LOAD_TIMEOUT_MS);
  };

  const onFrameLoad = () => {
    window.clearTimeout(timer.current);
    setStatus("ready");
  };

  const stop = () => {
    attempt.current++;
    window.clearTimeout(timer.current);
    setFrame(false);
    setStatus("idle");
  };

  return (
    <section id="live-demo" className="border-t border-white/[0.07] bg-[#07090a] py-20 lg:py-28">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="reveal lg:col-span-6">
            <Eyebrow index="04">Live wallpaper showcase</Eyebrow>
            <h2 className={cn(h2Class, "mt-6")}>See what your desktop could look like.</h2>
          </div>
          <p className={cn(leadClass, "reveal lg:col-span-5 lg:col-start-8 lg:pt-11")}>
            Explore the Pixel Engineer live wallpaper — an interactive HTML wallpaper created by the developer and used
            to demonstrate DynamicDesk&rsquo;s live wallpaper capabilities.
          </p>
        </div>

        {/* ---------- Preview stage ---------- */}
        <div className="wall-live relative mt-12 aspect-[16/9] min-h-[320px] w-full overflow-hidden rounded-[10px] border border-white/10">
          {posterOk && (
            <img
              src="/images/pixel-engineer-live-wallpaper.webp"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              onError={() => setPosterOk(false)}
              alt="Pixel Engineer live wallpaper: a pixel-art engineer on a dark grassy field at night, with a full moon, drifting clouds, ferns and a purple robotic bug."
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          {frame && (
            <iframe
              src={WALLPAPER_URL}
              title="Pixel Engineer live wallpaper — interactive browser preview"
              onLoad={onFrameLoad}
              allow=""
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              className={cn(
                "absolute inset-0 h-full w-full border-0 transition-opacity duration-500",
                status === "ready" ? "opacity-100" : "opacity-0",
              )}
            />
          )}

          {status !== "ready" && (
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-t from-black/75 via-black/35 to-black/20 p-6 text-center">
              {status === "idle" && (
                <div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={load}
                      className="inline-flex h-12 items-center gap-2.5 rounded-[7px] bg-paper px-5 text-[0.95rem] font-semibold text-ink transition-colors duration-200 hover:bg-white"
                    >
                      <PlayIcon size={17} />
                      Load interactive preview
                    </button>
                    <Ext
                      href={WALLPAPER_URL}
                      className="inline-flex h-12 items-center gap-2 rounded-[7px] border border-white/30 bg-ink/60 px-5 text-[0.95rem] font-semibold text-paper transition-colors duration-200 hover:border-white/60"
                    >
                      Open Live Wallpaper
                      <ArrowUpRightIcon size={17} />
                    </Ext>
                  </div>
                  <p className="mx-auto mt-4 max-w-[30rem] text-[0.86rem] leading-[1.55] text-mist">
                    Loads on request to keep this page fast. Once it&rsquo;s running, move your cursor — the engineer
                    follows it.
                  </p>
                </div>
              )}

              {status === "loading" && (
                <p role="status" className="flex items-center gap-3 text-[0.95rem] font-medium text-paper">
                  <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-volt" />
                  Loading the live wallpaper&hellip;
                </p>
              )}

              {status === "failed" && (
                <div role="alert" className="max-w-[32rem]">
                  <p className="text-[1.1rem] font-semibold text-paper">The embedded preview didn&rsquo;t load here.</p>
                  <p className="mt-2 text-[0.92rem] leading-[1.6] text-mist">
                    Your connection, browser or network may be blocking it. You can still open the wallpaper directly —
                    it runs in a browser tab for demonstration.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <Ext
                      href={WALLPAPER_URL}
                      className="inline-flex h-12 items-center gap-2 rounded-[7px] bg-volt px-5 text-[0.95rem] font-semibold text-ink transition-colors duration-200 hover:bg-volt-hi"
                    >
                      Open Interactive Wallpaper
                      <ArrowUpRightIcon size={17} />
                    </Ext>
                    <button
                      type="button"
                      onClick={load}
                      className="inline-flex h-12 items-center rounded-[7px] border border-white/30 px-5 text-[0.95rem] font-semibold text-paper hover:border-white/60"
                    >
                      Try again
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {status === "ready" && (
            <button
              type="button"
              onClick={stop}
              className="absolute right-3 top-3 inline-flex h-9 items-center gap-2 rounded-[6px] border border-white/20 bg-ink/85 px-3 text-[0.82rem] font-medium text-paper transition-colors duration-200 hover:border-white/50"
            >
              <StopIcon size={14} />
              Stop preview
            </button>
          )}
        </div>
        <p className="mt-3 text-[0.82rem] leading-[1.6] text-dim">
          The interactive preview is served from owsam22.github.io. If it stays blank in your browser, use Open Live
          Wallpaper instead.
        </p>

        {/* ---------- URL toolbar ---------- */}
        <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-[7px] border border-white/10 bg-ink px-4">
            <span className="hidden shrink-0 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-dim sm:inline">
              Wallpaper URL
            </span>
            <code className="truncate font-mono text-[0.84rem] text-mist">{WALLPAPER_URL}</code>
          </div>
          <CopyButton text={WALLPAPER_URL} label="Copy Wallpaper URL" />
          <Ext
            href={WALLPAPER_URL}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[7px] border border-white/15 px-4 text-sm font-medium text-paper transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.04]"
          >
            Open Live Wallpaper
            <ArrowUpRightIcon size={16} />
          </Ext>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:gap-16">
          <div className="reveal border-t border-white/10 pt-6">
            <h3 className="text-[1.15rem] font-semibold text-paper">What you&rsquo;re looking at</h3>
            <p className="mt-3 text-[0.98rem] leading-[1.65] text-fog">
              The browser preview is a demonstration of the wallpaper content. It is not DynamicDesk itself running on
              your Windows desktop. Installed on your PC, DynamicDesk displays this same page behind your desktop icons
              and windows while you are plugged in.
            </p>
          </div>
          <div className="reveal border-t border-white/10 pt-6">
            <h3 className="text-[1.15rem] font-semibold text-paper">Use it with DynamicDesk</h3>
            <p className="mt-3 text-[0.98rem] leading-[1.65] text-fog">
              To use this wallpaper with DynamicDesk, copy its URL and configure it as your live wallpaper in the
              application.
            </p>
            <ol className="mt-4 space-y-2 text-[0.95rem] leading-[1.6] text-mist">
              <li className="flex gap-3">
                <span className="font-mono text-volt">1</span>
                Copy the wallpaper URL above.
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-volt">2</span>
                <span>
                  In DynamicDesk, under <strong className="font-semibold text-paper">Live Wallpaper</strong>, choose{" "}
                  <strong className="font-semibold text-paper">Remote Web Link (URL)</strong>, paste it and select{" "}
                  <strong className="font-semibold text-paper">Load Link</strong>.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-volt">3</span>
                <span>
                  Select <strong className="font-semibold text-paper">Save &amp; Apply Settings</strong>.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
