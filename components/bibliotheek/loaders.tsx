import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Loaders
 *
 * Vier laadindicatoren in één bestand: een draaiende ring, stuiterende
 * stippen, een equalizer en twee bolletjes in een baan. Ze nemen de
 * tekstkleur over en melden zich bij schermlezers als "Laden".
 */

export interface LoaderProps {
  className?: string;
  /** Wat schermlezers horen. */
  label?: string;
}

export function Spinner({ className, label = "Laden" }: LoaderProps) {
  return (
    <span role="status" aria-label={label} className={cn("inline-block size-6 text-neutral-900 dark:text-white", className)}>
      <svg viewBox="0 0 24 24" className="size-full motion-safe:animate-spin" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeOpacity="0.15" strokeWidth="2.5" />
        <path d="M21.5 12A9.5 9.5 0 0 0 12 2.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function DotsLoader({ className, label = "Laden" }: LoaderProps) {
  return (
    <span role="status" aria-label={label} className={cn("inline-flex h-6 items-center gap-1.5 text-neutral-900 dark:text-white", className)}>
      {[0, 1, 2].map((i) => (
        <span key={i} className="size-2 rounded-full bg-current motion-safe:animate-loader-dot" style={{ animationDelay: `${i * 0.16}s` }} />
      ))}
    </span>
  );
}

export function BarsLoader({ className, label = "Laden" }: LoaderProps) {
  return (
    <span role="status" aria-label={label} className={cn("inline-flex h-6 items-end gap-[3px] text-neutral-900 dark:text-white", className)}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="h-full w-1 origin-bottom rounded-full bg-current motion-safe:animate-loader-bar" style={{ animationDelay: `${[0.1, 0.35, 0, 0.25, 0.5][i]}s` }} />
      ))}
    </span>
  );
}

export function OrbitLoader({ className, label = "Laden" }: LoaderProps) {
  return (
    <span role="status" aria-label={label} className={cn("relative inline-block size-6 text-neutral-900 dark:text-white", className)}>
      <span className="absolute inset-0 rounded-full border-2 border-current opacity-15" />
      <span className="absolute inset-0 motion-safe:animate-spin" style={{ animationDuration: "1.1s" }}>
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/4 rounded-full bg-current" />
      </span>
      <span className="absolute inset-[5px] motion-safe:animate-spin" style={{ animationDuration: "0.8s", animationDirection: "reverse" }}>
        <span className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 -translate-y-1/4 rounded-full bg-current opacity-60" />
      </span>
    </span>
  );
}
