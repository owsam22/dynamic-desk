import { useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { LINKS } from "@/lib/site";
import { CheckIcon, CopyIcon, WindowsGlyph } from "./Icons";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[76rem] px-5 sm:px-8", className)}>{children}</div>;
}

/** External link: always opens in a new tab and says so to assistive tech. */
export function Ext({ children, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** Small numbered label that opens every section. */
export function Eyebrow({ index, children, className }: { index: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.18em] text-fog", className)}>
      <span className="text-volt">{index}</span>
      <span aria-hidden="true" className="h-px w-8 bg-white/20" />
      {children}
    </p>
  );
}

export const h2Class =
  "text-[clamp(1.9rem,3.7vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.032em] text-paper text-balance";

export const leadClass = "text-[1.06rem] leading-[1.65] text-mist/90 text-pretty";

const btnBase =
  "inline-flex h-12 items-center justify-center gap-2.5 rounded-[7px] px-5 text-[0.95rem] font-semibold transition-colors duration-200";

/** The one primary action on the site: go to the official latest-release page. */
export function DownloadLink({
  label = "Download for Windows",
  tone = "volt",
  className,
}: {
  label?: string;
  tone?: "volt" | "ink";
  className?: string;
}) {
  return (
    <Ext
      href={LINKS.download}
      className={cn(
        btnBase,
        tone === "volt" ? "bg-volt text-ink hover:bg-volt-hi" : "bg-ink text-paper hover:bg-[#1c2126]",
        className,
      )}
    >
      <WindowsGlyph size={15} />
      {label}
    </Ext>
  );
}

export function GhostLink({
  href,
  children,
  className,
  external = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(btnBase, "border border-white/15 text-paper hover:border-white/40 hover:bg-white/[0.04]", className);
  return external ? (
    <Ext href={href} className={cls}>
      {children}
    </Ext>
  ) : (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function CopyButton({
  text,
  label = "Copy",
  className,
}: {
  text: string;
  label?: string;
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async () => {
    const ok = await writeClipboard(text);
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[7px] border px-4 text-sm font-medium transition-colors duration-200",
        state === "copied"
          ? "border-volt/50 text-volt"
          : "border-white/15 text-paper hover:border-white/40 hover:bg-white/[0.04]",
        className,
      )}
    >
      {state === "copied" ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
      <span aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Press Ctrl+C to copy" : label}
      </span>
    </button>
  );
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}
