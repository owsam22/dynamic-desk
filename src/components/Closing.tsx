import { useEffect, useState } from "react";
import { LINKS, NAV_ITEMS, VERSION } from "@/lib/site";
import { ArrowUpRightIcon, GitHubIcon, MailIcon } from "./Icons";
import { Container, DownloadLink, Ext } from "./Primitives";

/** Closing call to action — the one light surface on the page, so it reads as a clear end point. */
export function FinalCta() {
  return (
    <section id="download" className="on-light bg-[#e8ecee] text-ink" aria-labelledby="download-heading">
      <div className="flow flow-run text-ink/25" aria-hidden="true" />
      <Container className="py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <h2
            id="download-heading"
            className="text-[clamp(2.2rem,5.2vw,4.4rem)] font-semibold leading-[1] tracking-[-0.04em] text-balance lg:col-span-7"
          >
            Give your desktop a smarter way to stay dynamic.
          </h2>
          <div className="lg:col-span-5 lg:pb-1.5">
            <p className="max-w-[30rem] text-[1.1rem] leading-[1.6] text-[#333b41] text-pretty">
              Enjoy interactive wallpapers when plugged in and switch to static backgrounds when running on battery.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <DownloadLink label="Download DynamicDesk" tone="ink" className="max-sm:w-full" />
              <Ext
                href={LINKS.repo}
                className="inline-flex items-center gap-1.5 text-[0.98rem] font-semibold text-ink underline decoration-ink/30 underline-offset-[5px] transition-colors hover:decoration-ink"
              >
                Explore Source Code
                <ArrowUpRightIcon size={17} />
              </Ext>
            </div>
            <p className="mt-5 text-sm text-[#4a535a]">Windows x64 · Version {VERSION} · GitHub Releases</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

const footLink = "text-[0.94rem] text-fog transition-colors duration-200 hover:text-paper";

export function Footer() {
  // Deterministic for the prerendered HTML; corrected on the client if the year has rolled over.
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="bg-ink">
      <Container className="py-16 lg:py-20">
        {/* Developer credit */}
        <div className="grid gap-8 border-b border-white/10 pb-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-fog">Developer</p>
            <p className="mt-5 text-[1.6rem] font-semibold leading-[1.15] tracking-[-0.02em] text-paper">
              Built with curiosity by Samarpan Jayswal.
            </p>
          </div>
          <div className="lg:col-span-7">
            <blockquote className="border-l-2 border-volt/60 pl-5 text-[1.05rem] leading-[1.65] text-mist">
              &ldquo;DynamicDesk started with a simple problem: enjoying live wallpapers without keeping them active on
              battery power. Instead of settling for manual switching, I built a solution.&rdquo;
            </blockquote>
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 pl-5">
              <li>
                <Ext href={LINKS.portfolio} className={footLink}>
                  Developer Portfolio
                </Ext>
              </li>
              <li>
                <Ext href={LINKS.website} className={footLink}>
                  Personal Website
                </Ext>
              </li>
              <li>
                <Ext href={LINKS.devGithub} className={`${footLink} inline-flex items-center gap-2`}>
                  <GitHubIcon size={15} />
                  GitHub
                </Ext>
              </li>
              <li>
                <a href={LINKS.contact} className={`${footLink} inline-flex items-center gap-2`}>
                  <MailIcon size={16} />
                  contact@owsam22.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Product + navigation */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5" aria-label="DynamicDesk — back to top">
              <span className="icon-dd block h-7 w-7 rounded-[6px]" aria-hidden="true" />
              <span className="text-[1.05rem] font-semibold text-paper">DynamicDesk</span>
            </a>
            <p className="mt-4 max-w-[26rem] text-[0.94rem] leading-[1.65] text-fog">
              A power-aware live wallpaper manager for Windows. Interactive HTML wallpapers when your PC is plugged in,
              static backgrounds when it runs on battery.
            </p>
          </div>

          <nav aria-label="Product links" className="lg:col-span-4">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-dim">Product</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Ext href={LINKS.download} className={footLink}>
                  Latest release
                </Ext>
              </li>
              <li>
                <Ext href={LINKS.releases} className={footLink}>
                  All releases
                </Ext>
              </li>
              <li>
                <Ext href={LINKS.repo} className={footLink}>
                  GitHub repository
                </Ext>
              </li>
              <li>
                <Ext href={LINKS.wallpaper} className={footLink}>
                  Pixel Engineer live wallpaper demo
                </Ext>
              </li>
              <li>
                <Ext href={LINKS.issues} className={footLink}>
                  Report an issue
                </Ext>
              </li>
            </ul>
          </nav>

          <nav aria-label="On this page" className="lg:col-span-3">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.18em] text-dim">On this page</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className={footLink}>
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#requirements" className={footLink}>
                  System requirements
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="space-y-2 border-t border-white/10 pt-8 text-[0.82rem] leading-[1.6] text-dim">
          <p>
            &copy; {year} Samarpan Jayswal (owsam22). DynamicDesk is an independent project and is not affiliated with
            or endorsed by Microsoft. Windows and Microsoft Edge are trademarks of the Microsoft group of companies.
          </p>
          <p>Example static wallpaper photograph by William Carvalho, via Pexels.</p>
        </div>
      </Container>
    </footer>
  );
}
