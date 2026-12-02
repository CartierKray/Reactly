"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

/**
 * Expandable Card
 *
 * Een compacte rij die bij een klik uitgroeit tot een grote kaart in het
 * midden van het scherm, en bij sluiten terugkrimpt naar zijn plek. De
 * overgang meet waar de rij staat (FLIP), dus het voelt als één element.
 * Sluit met Escape, het kruisje of door ernaast te klikken.
 */

export interface ExpandableCardProps {
  title: string;
  subtitle?: string;
  /** Beeld of verloop, klein in de rij en groot in de kaart. */
  media: React.ReactNode;
  /** Tekst op de knop in de rij. */
  cta?: string;
  children: React.ReactNode;
  className?: string;
}

const FLIP = (van: DOMRect, naar: DOMRect) =>
  `translate(${van.left - naar.left}px, ${van.top - naar.top}px) scale(${van.width / naar.width}, ${van.height / naar.height})`;
const ZACHT = "cubic-bezier(0.32, 0.72, 0, 1)";
const useLayout = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

export function ExpandableCard({ title, subtitle, media, cta = "Bekijk", children, className }: ExpandableCardProps) {
  const [open, setOpen] = React.useState(false);
  const [zicht, setZicht] = React.useState(false);
  const kaart = React.useRef<HTMLButtonElement>(null);
  const paneel = React.useRef<HTMLDivElement>(null);
  const titelId = React.useId();
  const rust = React.useRef(false);

  React.useEffect(() => {
    rust.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useLayout(() => {
    if (!open) return;
    const k = kaart.current;
    const p = paneel.current;
    if (!k || !p) return;
    if (!rust.current) {
      p.style.transformOrigin = "top left";
      p.style.transition = "none";
      p.style.transform = FLIP(k.getBoundingClientRect(), p.getBoundingClientRect());
      p.getBoundingClientRect();
      p.style.transition = `transform 520ms ${ZACHT}`;
      p.style.transform = "";
    }
    setZicht(true);
    p.focus();
    const toets = (e: KeyboardEvent) => e.key === "Escape" && sluit();
    document.addEventListener("keydown", toets);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", toets);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const sluit = () => {
    const k = kaart.current;
    const p = paneel.current;
    setZicht(false);
    if (!k || !p || rust.current) {
      setOpen(false);
      k?.focus();
      return;
    }
    p.style.transition = `transform 420ms ${ZACHT}, opacity 420ms ease`;
    p.style.transform = FLIP(k.getBoundingClientRect(), p.getBoundingClientRect());
    p.style.opacity = "0";
    window.setTimeout(() => {
      setOpen(false);
      k.focus();
    }, 400);
  };

  return (
    <>
      <button
        ref={kaart}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className={cn(
          "group flex w-full items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-3 text-left transition hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-950 dark:hover:bg-white/[0.03]",
          open && "invisible",
          className,
        )}
      >
        <span className="size-14 shrink-0 overflow-hidden rounded-xl">{media}</span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-neutral-950 dark:text-white">{title}</span>
          {subtitle && <span className="block truncate text-sm text-neutral-500 dark:text-white/50">{subtitle}</span>}
        </span>
        <span className="rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-900 transition-colors group-hover:bg-neutral-950 group-hover:text-white dark:bg-white/10 dark:text-white dark:group-hover:bg-white dark:group-hover:text-neutral-950">
          {cta}
        </span>
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 grid place-items-center p-4">
            <div className={cn("absolute inset-0 bg-neutral-950/50 backdrop-blur-sm transition-opacity duration-300", zicht ? "opacity-100" : "opacity-0")} onClick={sluit} />
            <div
              ref={paneel}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titelId}
              tabIndex={-1}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl outline-none dark:bg-neutral-900"
            >
              <div className="h-56 overflow-hidden">{media}</div>
              <div className={cn("p-6 transition-opacity duration-300", zicht ? "opacity-100 delay-200" : "opacity-0")}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 id={titelId} className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">
                      {title}
                    </h2>
                    {subtitle && <p className="mt-0.5 text-sm text-neutral-500 dark:text-white/50">{subtitle}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={sluit}
                    aria-label="Sluiten"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 dark:bg-white/10 dark:text-white/70 dark:hover:bg-white/15"
                  >
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                </div>
                <div className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-white/65">{children}</div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
