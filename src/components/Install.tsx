import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { ASSET_NAME, LINKS, VERSION, WALLPAPER_URL } from "@/lib/site";
import { BatteryIcon, FolderIcon, PlugIcon } from "./Icons";
import { Container, CopyButton, DownloadLink, Ext, Eyebrow, h2Class, leadClass } from "./Primitives";

/** UI label exactly as it appears in the app. */
function Ui({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-paper">{children}</strong>;
}

function File({ children }: { children: ReactNode }) {
  return <code className="rounded-[4px] bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.86em] text-paper">{children}</code>;
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="reveal grid gap-x-8 gap-y-3 border-t border-white/10 py-9 sm:grid-cols-[3.5rem_1fr]">
      <span className="font-mono text-[1.5rem] leading-none text-volt" aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <h3 className="text-[1.35rem] font-semibold tracking-[-0.015em] text-paper">
          <span className="sr-only">Step {n}: </span>
          {title}
        </h3>
        <div className="mt-3 space-y-4 text-[0.98rem] leading-[1.7] text-fog">{children}</div>
      </div>
    </li>
  );
}

function Note({ tone = "ember", children }: { tone?: "ember" | "volt"; children: ReactNode }) {
  return (
    <p
      className={cn(
        "border-l-2 py-1 pl-4 text-[0.94rem] leading-[1.65] text-mist",
        tone === "ember" ? "border-ember" : "border-volt",
      )}
    >
      {children}
    </p>
  );
}

const listClass = "list-decimal space-y-1.5 pl-5 marker:font-mono marker:text-[0.85em] marker:text-dim";

export function Install() {
  return (
    <section id="installation" className="border-t border-white/[0.07] py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-28">
              <Eyebrow index="05">Installation</Eyebrow>
              <h2 className={cn(h2Class, "mt-6")}>Get started with DynamicDesk.</h2>
              <p className={cn(leadClass, "mt-5")}>Download, extract and start customizing your Windows desktop.</p>
              <DownloadLink label="Download Latest Version" className="mt-7 max-sm:w-full" />
              <p className="mt-3 text-[0.86rem] leading-[1.6] text-dim">
                Opens the official GitHub Releases page. There is no installer — DynamicDesk runs from the folder you
                extract.
              </p>
            </div>
          </div>

          <ol className="lg:col-span-8">
            <Step n={1} title="Download">
              <p>
                Click{" "}
                <Ext href={LINKS.download} className="font-semibold text-volt underline decoration-volt/40 underline-offset-4 hover:decoration-volt">
                  Download Latest Version
                </Ext>
                . You will be redirected to the official GitHub Releases page.
              </p>
              <p>
                Find the latest release and download the Windows x64 ZIP file from its <Ui>Assets</Ui> section. The
                current documented asset is <File>{ASSET_NAME}</File>. If the asset name changes, follow the actual
                filename shown on GitHub.
              </p>
              <figure>
                <div className="rounded-[8px] border border-white/10 bg-coal text-[0.88rem]" aria-hidden="true">
                  <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 font-medium text-mist">
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M0 2h10L5 9z" />
                    </svg>
                    Assets
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-3">
                    <span className="flex min-w-0 items-center gap-2.5 font-mono text-volt">
                      <FolderIcon size={16} className="shrink-0" />
                      <span className="truncate">{ASSET_NAME}</span>
                    </span>
                    <span className="shrink-0 rounded-[4px] bg-volt/[0.12] px-2 py-0.5 text-[0.76rem] font-medium text-volt">
                      this one
                    </span>
                  </div>
                  <div className="border-t border-white/[0.06] px-4 py-3 font-mono text-dim">Source code (zip)</div>
                  <div className="border-t border-white/[0.06] px-4 py-3 font-mono text-dim">Source code (tar.gz)</div>
                </div>
                <figcaption className="mt-2.5 text-[0.82rem] text-dim">
                  What to look for in the Assets list (illustration). The &ldquo;Source code&rdquo; entries are for
                  developers — you don&rsquo;t need them to run the app.
                </figcaption>
              </figure>
            </Step>

            <Step n={2} title="Extract">
              <ol className={listClass}>
                <li>Locate the downloaded ZIP — usually in your Downloads folder.</li>
                <li>Right-click it.</li>
                <li>
                  Select <Ui>Extract All</Ui>.
                </li>
                <li>Open the extracted folder.</li>
              </ol>
              <Note>
                <span className="font-semibold text-ember">Important:</span> extract the complete ZIP. Do not move only{" "}
                <File>DynamicDesk.exe</File> out of its folder — keep it together with the files it was extracted with.
              </Note>
            </Step>

            <Step n={3} title="Launch">
              <ol className={listClass}>
                <li>
                  Locate <File>DynamicDesk.exe</File> in the extracted folder.
                </li>
                <li>Double-click it to launch.</li>
              </ol>
              <p>
                On first launch, DynamicDesk may show its welcome message. If no wallpapers are configured, the Settings
                window opens to help you get started.
              </p>
              <p>
                DynamicDesk normally runs in the system tray rather than remaining as a regular open window. Look for
                its icon near the Windows clock, at the right-hand end of the taskbar. If it isn&rsquo;t visible,
                select the small arrow to show hidden icons.
              </p>
              <figure>
                <div
                  role="img"
                  aria-label="Illustration of the right-hand end of the Windows taskbar. The DynamicDesk icon is highlighted in the system tray, next to the hidden-icons arrow and to the left of the clock."
                  className="flex h-14 items-center justify-end gap-4 rounded-[8px] border border-white/10 bg-[#16191d] px-4 text-mist"
                >
                  <span className="mr-auto hidden text-[0.8rem] text-dim sm:block" aria-hidden="true">
                    Taskbar, right-hand side
                  </span>
                  <div className="flex items-center gap-4" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="m6 15 6-6 6 6" />
                    </svg>
                    <span className="relative grid place-items-center">
                      <span className="icon-dd block h-7 w-7 rounded-[6px] outline outline-2 outline-offset-[3px] outline-volt" />
                    </span>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M2.5 9.5a14 14 0 0 1 19 0M6 13a9 9 0 0 1 12 0M9.5 16.5a4 4 0 0 1 5 0" />
                    </svg>
                    <PlugIcon size={17} />
                    <span className="text-right text-[0.78rem] leading-[1.25] tabular-nums">
                      10:24 AM
                      <br />
                      <span className="text-dim">clock</span>
                    </span>
                  </div>
                </div>
                <figcaption className="mt-2.5 text-[0.82rem] text-dim">
                  Where to find DynamicDesk after launch (illustration). Double-click the icon to open the main window;
                  right-click it for the menu.
                </figcaption>
              </figure>
              <Note tone="volt">
                If Windows shows a security prompt, check that you downloaded the ZIP from the official GitHub
                repository before deciding to run it.
              </Note>
            </Step>

            <Step n={4} title="Configure wallpapers">
              <p>
                The main window is where you choose both wallpapers. Open it any time by double-clicking the tray icon,
                or right-click the icon and choose <Ui>Settings &amp; Options&hellip;</Ui>
              </p>
              <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="flex items-center gap-2 self-start font-medium text-paper">
                    <PlugIcon size={16} className="text-volt" />
                    Live wallpaper
                  </dt>
                  <dd>
                    Used on AC power. Choose <Ui>Remote Web Link (URL)</Ui>, paste a web address and select{" "}
                    <Ui>Load Link</Ui>. To use a file on your PC instead, choose <Ui>Local File (HTML or Video)</Ui> and
                    pick it with <Ui>Choose File&hellip;</Ui>
                  </dd>
                </div>
                <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="flex items-center gap-2 self-start font-medium text-paper">
                    <BatteryIcon size={16} className="text-ember" />
                    Static wallpaper
                  </dt>
                  <dd>
                    Used on battery. Select <Ui>Choose Image&hellip;</Ui> and pick a JPG, PNG or BMP image.{" "}
                    <Ui>Display Style</Ui> sets how it fits your screen: Fill, Center, Stretch, Tile or Span.
                  </dd>
                </div>
                <div className="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[11rem_1fr]">
                  <dt className="self-start font-medium text-paper">Power-aware behavior</dt>
                  <dd>
                    Keep <Ui>Automatically switch wallpapers based on AC / Battery power</Ui> turned on. Optional
                    settings include <Ui>Pause live wallpaper during games and fullscreen applications</Ui> and{" "}
                    <Ui>Start DynamicDesk automatically with Windows</Ui>.
                  </dd>
                </div>
              </dl>
              <p>
                When you&rsquo;re done, select <Ui>Save &amp; Apply Settings</Ui>.
              </p>

              <div className="rounded-[8px] border border-white/10 bg-coal p-4 sm:p-5">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-dim">Recommended example</p>
                <div className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-[8.5rem_1fr] sm:items-center">
                  <span className="text-[0.92rem] font-medium text-paper">Live wallpaper</span>
                  <div className="flex min-w-0 flex-wrap items-center gap-3">
                    <code className="min-w-0 flex-1 basis-56 truncate rounded-[6px] border border-white/10 bg-ink px-3 py-2.5 font-mono text-[0.82rem] text-mist">
                      {WALLPAPER_URL}
                    </code>
                    <CopyButton text={WALLPAPER_URL} label="Copy URL" />
                  </div>
                  <span className="mt-2 text-[0.92rem] font-medium text-paper sm:mt-0">Static wallpaper</span>
                  <span className="text-[0.92rem] text-fog">A local image of your choice.</span>
                </div>
              </div>
            </Step>

            <Step n={5} title="Enjoy automatic switching">
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <PlugIcon size={18} className="mt-1 shrink-0 text-volt" />
                  <span>
                    When the device is connected to AC power, DynamicDesk applies the configured live wallpaper mode.
                  </span>
                </li>
                <li className="flex gap-3">
                  <BatteryIcon size={18} className="mt-1 shrink-0 text-ember" />
                  <span>When the device switches to battery power, it applies the configured static wallpaper mode.</span>
                </li>
                <li className="flex gap-3">
                  <span className="icon-dd mt-1 block h-[18px] w-[18px] shrink-0 rounded-[4px]" aria-hidden="true" />
                  <span>You can access the application through the system tray at any time.</span>
                </li>
              </ul>
              <Note tone="volt">
                Want to see a switch without unplugging? Right-click the tray icon, open <Ui>Simulation Override</Ui> and
                choose <Ui>Simulated Battery Power</Ui>. Set it back to <Ui>Actual (Hardware Power)</Ui> when you&rsquo;re
                done.
              </Note>
            </Step>
          </ol>
        </div>

        <p className="mt-2 border-t border-white/10 pt-6 text-[0.86rem] text-dim">
          These steps follow the project README and the settings shown in version {VERSION}. Labels may change in later
          releases —{" "}
          <Ext href={LINKS.releases} className="text-fog underline decoration-white/25 underline-offset-4 hover:text-paper">
            check the release notes
          </Ext>{" "}
          for version-specific details.
        </p>
      </Container>
    </section>
  );
}
