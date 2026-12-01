import { useEffect, useId, useState } from "react";
import { cn } from "@/utils/cn";
import { LINKS, NAV_ITEMS } from "@/lib/site";
import { CloseIcon, GitHubIcon, MenuIcon, WindowsGlyph } from "./Icons";
import { Container, Ext } from "./Primitives";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently crossing the middle of the viewport.
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    if (!("IntersectionObserver" in window) || sections.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onWide = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-white/10 bg-ink/95 backdrop-blur-sm" : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only rounded-md bg-volt px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60]"
      >
        Skip to content
      </a>

      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="DynamicDesk — back to top">
          <span className="icon-dd block h-7 w-7 rounded-[6px]" aria-hidden="true" />
          <span className="text-[1.02rem] font-semibold tracking-[-0.01em] text-paper">DynamicDesk</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={cn(
                "text-sm transition-colors duration-200 hover:text-paper",
                active === item.id ? "text-paper" : "text-fog",
              )}
            >
              {item.label}
            </a>
          ))}
          <Ext
            href={LINKS.repo}
            className="inline-flex items-center gap-2 text-sm text-fog transition-colors duration-200 hover:text-paper"
          >
            <GitHubIcon size={16} />
            GitHub
          </Ext>
        </nav>

        <div className="flex items-center gap-2">
          <Ext
            href={LINKS.download}
            className="inline-flex h-10 items-center gap-2 rounded-[7px] bg-volt px-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-volt-hi max-[359px]:hidden sm:px-4"
          >
            <WindowsGlyph size={13} />
            <span className="sm:hidden">Download</span>
            <span className="hidden sm:inline">Download for Windows</span>
          </Ext>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-[7px] border border-white/15 text-paper hover:border-white/40 lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </Container>

      <div id={menuId} hidden={!open} className="border-t border-white/10 lg:hidden">
        <Container className="pb-6 pt-2">
          <nav aria-label="Mobile">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.id} className="border-b border-white/[0.07]">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex h-[3.25rem] items-center text-[1.05rem] text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="border-b border-white/[0.07]">
                <Ext href={LINKS.repo} className="flex h-[3.25rem] items-center gap-2.5 text-[1.05rem] text-paper">
                  <GitHubIcon size={18} />
                  GitHub
                </Ext>
              </li>
            </ul>
          </nav>
          <Ext
            href={LINKS.download}
            className="mt-5 flex h-12 items-center justify-center gap-2.5 rounded-[7px] bg-volt text-[0.95rem] font-semibold text-ink"
          >
            <WindowsGlyph size={15} />
            Download for Windows
          </Ext>
        </Container>
      </div>
    </header>
  );
}
