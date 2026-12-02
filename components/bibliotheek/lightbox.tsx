"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

/**
 * Lightbox
 *
 * Een galerij van miniaturen die bij een klik schermvullend opent, met
 * pijlen, een teller en een onderschrift. Blader met de pijltjestoetsen of
 * door te vegen; Escape of het kruisje sluit en zet de focus terug.
 */

export interface LightboxItem {
  /** Afbeelding (url) of eigen inhoud. */
  src?: string;
  content?: React.ReactNode;
  caption?: string;
}

export interface LightboxProps {
  items: LightboxItem[];
  className?: string;
}

function Beeld({ item, groot }: { item: LightboxItem; groot?: boolean }) {
  if (item.src)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={item.src} alt={item.caption ?? ""} className={cn("size-full", groot ? "object-contain" : "object-cover")} />;
  return <div className="size-full">{item.content}</div>;
}

export function Lightbox({ items, className }: LightboxProps) {
  const [open, setOpen] = React.useState<number | null>(null);
  const terug = React.useRef<HTMLButtonElement | null>(null);
  const veeg = React.useRef<number | null>(null);

  const ga = React.useCallback((stap: number) => setOpen((o) => (o === null ? o : (o + stap + items.length) % items.length)), [items.length]);
  const sluit = React.useCallback(() => {
    setOpen(null);
    terug.current?.focus();
  }, []);

  React.useEffect(() => {
    if (open === null) return;
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") sluit();
      else if (e.key === "ArrowRight") ga(1);
      else if (e.key === "ArrowLeft") ga(-1);
    };
    document.addEventListener("keydown", toets);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", toets);
      document.body.style.overflow = overflow;
    };
  }, [open, ga, sluit]);

  const pijl = "grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20";

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3", className)}>
        {items.map((item, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={(e) => {
                terug.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Open ${item.caption ?? `beeld ${i + 1}`}`}
              className="group block aspect-square w-full overflow-hidden rounded-2xl"
            >
              <span className="block size-full transition-transform duration-500 group-hover:scale-105">
                <Beeld item={item} />
              </span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={items[open]?.caption ?? "Beeld"}
            className="fixed inset-0 z-50 flex flex-col bg-neutral-950/95 motion-safe:animate-lightbox-in"
            onPointerDown={(e) => {
              veeg.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (veeg.current !== null && Math.abs(e.clientX - veeg.current) > 60) ga(e.clientX < veeg.current ? 1 : -1);
              veeg.current = null;
            }}
          >
            <div className="flex items-center justify-between p-4 text-sm text-white/70">
              <span className="tabular-nums">
                {open + 1} / {items.length}
              </span>
              <button type="button" onClick={sluit} aria-label="Sluiten" autoFocus className={pijl}>
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              <div key={open} className="aspect-[4/3] max-h-full w-full max-w-4xl overflow-hidden rounded-2xl motion-safe:animate-lightbox-in">
                <Beeld item={items[open]} groot />
              </div>
              <button type="button" onClick={() => ga(-1)} aria-label="Vorige" className={cn(pijl, "absolute left-4 hidden sm:grid")}>
                <svg viewBox="0 0 16 16" className="size-5" aria-hidden>
                  <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button type="button" onClick={() => ga(1)} aria-label="Volgende" className={cn(pijl, "absolute right-4 hidden sm:grid")}>
                <svg viewBox="0 0 16 16" className="size-5 rotate-180" aria-hidden>
                  <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
            <p className="p-5 text-center text-sm text-white/75">{items[open]?.caption}</p>
          </div>,
          document.body,
        )}
    </>
  );
}
