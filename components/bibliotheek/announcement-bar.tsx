"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Announcement Bar
 *
 * Een smalle balk boven je site voor nieuws of een actie: een label, een
 * korte zin met pijl en een glans die er af en toe overheen trekt. Weg te
 * klikken; met storageKey blijft hij weg, ook na herladen.
 */

export interface AnnouncementBarProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string;
  href?: string;
  /** Onthoud het wegklikken in localStorage onder deze sleutel. */
  storageKey?: string;
  dismissible?: boolean;
}

export function AnnouncementBar({ label = "Nieuw", href, storageKey, dismissible = true, className, children, ...props }: AnnouncementBarProps) {
  const [open, setOpen] = React.useState(true);

  React.useEffect(() => {
    if (!storageKey) return;
    try {
      if (window.localStorage.getItem(storageKey) === "weg") setOpen(false);
    } catch {
      /* geen opslag beschikbaar */
    }
  }, [storageKey]);

  const sluit = () => {
    setOpen(false);
    if (!storageKey) return;
    try {
      window.localStorage.setItem(storageKey, "weg");
    } catch {
      /* geen opslag beschikbaar */
    }
  };

  const Tekst = href ? "a" : "span";
  return (
    <div
      className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-out", open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0", className)}
      aria-hidden={!open}
      {...props}
    >
      <div className="overflow-hidden">
        <div className="relative isolate flex min-h-11 items-center justify-center gap-3 overflow-hidden bg-neutral-950 px-12 py-2 text-sm text-white dark:bg-white dark:text-neutral-950">
          <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/3 -z-10 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/15 to-transparent motion-safe:animate-announcement-shine dark:via-neutral-950/10" />
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider dark:bg-neutral-950/10">{label}</span>
          <Tekst {...(href ? { href } : {})} className="group inline-flex items-center gap-1.5 font-medium">
            {children}
            {href && (
              <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            )}
          </Tekst>
          {dismissible && (
            <button
              type="button"
              onClick={sluit}
              tabIndex={open ? 0 : -1}
              aria-label="Melding sluiten"
              className="absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white dark:text-neutral-950/60 dark:hover:bg-neutral-950/10 dark:hover:text-neutral-950"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
