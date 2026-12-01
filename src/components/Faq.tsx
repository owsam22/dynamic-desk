import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { LINKS } from "@/lib/site";
import { PlusIcon } from "./Icons";
import { Container, Ext, Eyebrow, h2Class, leadClass } from "./Primitives";

const linkClass = "text-paper underline decoration-white/30 underline-offset-4 hover:decoration-volt";

function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-mist">{children}</strong>;
}

/** Answers reflect the README and the application source at the current release. */
const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "What is DynamicDesk?",
    a: (
      <p>
        DynamicDesk is a Windows desktop application that automatically switches between interactive HTML wallpapers
        and static backgrounds based on your computer&rsquo;s power state: a live wallpaper while you are connected to
        AC power, a static image while you run on battery. It is built with C#, .NET, Windows Forms, Windows APIs and
        Microsoft Edge WebView2 by Samarpan Jayswal (owsam22).
      </p>
    ),
  },
  {
    q: "Is DynamicDesk free?",
    a: (
      <p>
        Yes. DynamicDesk is free to download and is distributed through its official{" "}
        <Ext href={LINKS.releases} className={linkClass}>
          GitHub Releases
        </Ext>{" "}
        page. The source code is available to read in the{" "}
        <Ext href={LINKS.repo} className={linkClass}>
          GitHub repository
        </Ext>
        .
      </p>
    ),
  },
  {
    q: "Does it work on Windows 11?",
    a: (
      <p>
        DynamicDesk is released as a Windows 64-bit (x64) build, and its application manifest declares Windows 10 and
        Windows 11. If something doesn&rsquo;t behave as expected on your setup, please{" "}
        <Ext href={LINKS.issues} className={linkClass}>
          report it on GitHub
        </Ext>{" "}
        and include your Windows version.
      </p>
    ),
  },
  {
    q: "Does it support live HTML wallpapers?",
    a: (
      <p>
        Yes. DynamicDesk displays web-based wallpapers using Microsoft Edge WebView2. You can point it at a remote web
        link (URL), such as the Pixel Engineer demo, or at a local file. The file picker in the current release accepts
        HTML files and also lists common video formats.
      </p>
    ),
  },
  {
    q: "Does DynamicDesk automatically switch wallpapers?",
    a: (
      <>
        <p>
          Yes — that is its main job. It monitors whether your PC is on AC power or battery and applies the live
          wallpaper on AC power and the static wallpaper on battery.
        </p>
        <p>
          Power status is checked on a short interval (adjustable in the advanced settings), so a change can take a few
          seconds to appear. From the tray menu you can <B>Pause Automation</B>, resume it, or{" "}
          <B>Reapply Current Mode</B> manually.
        </p>
      </>
    ),
  },
  {
    q: "Why does DynamicDesk run in the system tray?",
    a: (
      <p>
        It needs to keep running to watch your power state and display the wallpaper, but it doesn&rsquo;t need a
        window in your way. So it stays in the Windows notification area near the clock. Double-click the tray icon to
        open the main window, or right-click it for the menu. If you can&rsquo;t see the icon, check the hidden icons
        arrow on the taskbar.
      </p>
    ),
  },
  {
    q: "Do I need Microsoft Edge WebView2?",
    a: (
      <p>
        Yes, WebView2 is required for HTML wallpaper rendering. The self-contained release includes the .NET runtime,
        but the WebView2 Runtime is a separate component. Many Windows systems already have it; if yours doesn&rsquo;t,
        install it from{" "}
        <Ext href={LINKS.webview2} className={linkClass}>
          Microsoft&rsquo;s WebView2 page
        </Ext>
        .
      </p>
    ),
  },
  {
    q: "Does the live wallpaper require an internet connection?",
    a: (
      <p>
        Remote, URL-based live wallpapers need internet access to load. Local HTML wallpapers can use the assets stored
        alongside them on your PC.
      </p>
    ),
  },
  {
    q: "How do I change my live or static wallpaper?",
    a: (
      <p>
        Open DynamicDesk from its tray icon (double-click it, or right-click and choose <B>Settings &amp; Options&hellip;</B>).
        Pick a new live wallpaper — a <B>Remote Web Link (URL)</B> or a <B>Local File</B> — or select{" "}
        <B>Choose Image&hellip;</B> for a new static wallpaper, then select <B>Save &amp; Apply Settings</B>.
      </p>
    ),
  },
  {
    q: "What happens when I close DynamicDesk?",
    a: (
      <>
        <p>
          Closing the main window only sends DynamicDesk back to the tray, where it keeps working.
        </p>
        <p>
          Choosing <B>Exit</B> from the tray menu closes the application. The wallpaper is displayed only while
          DynamicDesk is running, so exiting closes the wallpaper experience and stops automatic switching until you
          launch it again.
        </p>
      </>
    ),
  },
  {
    q: "How can I report a bug?",
    a: (
      <p>
        Open an issue on the{" "}
        <Ext href={LINKS.issues} className={linkClass}>
          GitHub issue tracker
        </Ext>
        . It helps to include your Windows version, your DynamicDesk version, the steps to reproduce the problem and any
        error messages or logs (from the tray menu, choose <B>Open Logs Folder</B>). You can also email{" "}
        <a href={LINKS.contact} className={linkClass}>
          contact@owsam22.com
        </a>
        .
      </p>
    ),
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-t border-white/[0.07] py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-28">
              <Eyebrow index="08">FAQ</Eyebrow>
              <h2 className={cn(h2Class, "mt-6")}>Questions, answered.</h2>
              <p className={cn(leadClass, "mt-5")}>
                Short, factual answers based on the project&rsquo;s README and source code. Something missing?{" "}
                <Ext href={LINKS.issues} className={linkClass}>
                  Ask on GitHub
                </Ext>
                .
              </p>
            </div>
          </div>

          <div className="border-b border-white/10 lg:col-span-8">
            {FAQ.map((item, i) => (
              <details key={item.q} className="faq group border-t border-white/10" open={i === 0}>
                <summary className="flex items-center justify-between gap-6 py-5 transition-colors duration-200 hover:text-volt">
                  <h3 className="text-[1.08rem] font-medium tracking-[-0.005em]">{item.q}</h3>
                  <PlusIcon size={20} className="faq-plus shrink-0 text-fog" />
                </summary>
                <div className="faq-body space-y-3 pb-6 pr-6 text-[0.98rem] leading-[1.7] text-fog sm:pr-12">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
