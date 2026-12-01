import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { LINKS } from "@/lib/site";
import { ArrowUpRightIcon } from "./Icons";
import { Container, Ext, Eyebrow, h2Class, leadClass } from "./Primitives";

const SPECS: { term: string; value: ReactNode }[] = [
  {
    term: "Operating system",
    value: (
      <>
        A Windows 64-bit system. Releases are built for Windows x64, and the application manifest declares Windows 10
        and Windows 11.
      </>
    ),
  },
  {
    term: "WebView2 Runtime",
    value: <>Microsoft Edge WebView2 Runtime, used for HTML wallpaper rendering.</>,
  },
  {
    term: ".NET runtime",
    value: <>Included in the self-contained release. No separate .NET installation is needed.</>,
  },
  {
    term: "Internet",
    value: <>An internet connection for remote, URL-based live wallpapers. Local HTML wallpapers use their own local files.</>,
  },
  {
    term: "Wallpapers",
    value: <>A configured live HTML wallpaper and a static image (JPG, PNG or BMP).</>,
  },
];

export function Requirements() {
  return (
    <section id="requirements" className="border-t border-white/[0.07] py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="reveal lg:col-span-5">
            <Eyebrow index="06">System requirements</Eyebrow>
            <h2 className={cn(h2Class, "mt-6")}>Built for Windows.</h2>
            <p className={cn(leadClass, "mt-5 max-w-[30rem]")}>
              The self-contained .NET release includes the .NET runtime, so the download has what it needs to start.
              The WebView2 Runtime is a separate Microsoft component: it is already present on many Windows systems,
              but it may need to be installed separately on yours.
            </p>
            <Ext
              href={LINKS.webview2}
              className="mt-7 inline-flex h-11 items-center gap-2 rounded-[7px] border border-white/15 px-4 text-sm font-medium text-paper transition-colors duration-200 hover:border-white/40 hover:bg-white/[0.04]"
            >
              Get WebView2 Runtime from Microsoft
              <ArrowUpRightIcon size={16} />
            </Ext>
          </div>

          <dl className="reveal lg:col-span-7">
            {SPECS.map((s) => (
              <div
                key={s.term}
                className="grid gap-x-8 gap-y-1.5 border-t border-white/10 py-5 last:border-b sm:grid-cols-[11rem_1fr]"
              >
                <dt className="pt-0.5 font-mono text-[0.74rem] uppercase tracking-[0.14em] text-fog">{s.term}</dt>
                <dd className="text-[1rem] leading-[1.6] text-mist">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}

const REASONS = [
  {
    title: "No manual switching",
    body: "You don't need to change wallpaper modes by hand every time the power source changes. Plug in or unplug, and DynamicDesk applies the matching mode.",
  },
  {
    title: "Interactive when plugged in",
    body: "Keep an interactive, web-based desktop experience for the times your PC is connected to AC power.",
  },
  {
    title: "Static on battery",
    body: "Use a static background of your choice while the PC is running on battery.",
  },
  {
    title: "Controlled from the tray",
    body: "Open settings, pause automation, reapply the current mode or exit — all from the Windows system tray.",
  },
];

export function Why() {
  return (
    <section id="why" className="border-t border-white/[0.07] bg-coal py-20 lg:py-28">
      <Container>
        <div className="reveal max-w-[46rem]">
          <Eyebrow index="07">Why DynamicDesk</Eyebrow>
          <h2 className={cn(h2Class, "mt-6")}>A more thoughtful way to use live wallpapers.</h2>
        </div>

        <ul className="mt-12 border-b border-white/10">
          {REASONS.map((r, i) => (
            <li
              key={r.title}
              className="reveal grid gap-x-10 gap-y-2 border-t border-white/10 py-7 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.35fr)] md:items-baseline"
            >
              <span className="font-mono text-[0.78rem] text-volt" aria-hidden="true">
                {String.fromCharCode(65 + i)}
              </span>
              <h3 className="text-[1.3rem] font-semibold tracking-[-0.015em] text-paper">{r.title}</h3>
              <p className="text-[1rem] leading-[1.65] text-fog">{r.body}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
