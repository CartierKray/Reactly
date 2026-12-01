"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Copy Button
 *
 * Kopieert tekst naar het klembord; het icoon morpht naar een vinkje en
 * schermlezers horen "Gekopieerd". Voor installatieregels, kortingscodes en
 * API-sleutels in je documentatie.
 */

export interface CopyButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onCopy"> {
  /** De tekst die gekopieerd wordt. */
  value: string;
  /** Tekst naast het icoon (leeg voor alleen een icoon). */
  label?: string;
  /** Tekst na het kopiëren. */
  copiedLabel?: string;
  /** Na kopiëren aangeroepen. */
  onCopy?: (value: string) => void;
}

export function CopyButton({ value, label, copiedLabel = "Gekopieerd", onCopy, className, ...props }: CopyButtonProps) {
  const [klaar, setKlaar] = React.useState(false);
  const timer = React.useRef<number | null>(null);

  React.useEffect(() => () => {
    if (timer.current) window.clearTimeout(timer.current);
  }, []);

  const kopieer = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const veld = document.createElement("textarea");
      veld.value = value;
      veld.setAttribute("readonly", "");
      veld.style.position = "fixed";
      veld.style.opacity = "0";
      document.body.appendChild(veld);
      veld.select();
      document.execCommand("copy");
      veld.remove();
    }
    setKlaar(true);
    onCopy?.(value);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setKlaar(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={kopieer}
      aria-label={label ? undefined : klaar ? copiedLabel : "Kopieer"}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-lg border border-neutral-200 bg-white px-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-950 active:scale-[0.97] dark:border-white/10 dark:bg-neutral-900 dark:text-white/75 dark:hover:bg-neutral-800 dark:hover:text-white",
        className,
      )}
      {...props}
    >
      <span className="relative size-4">
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className={cn("absolute inset-0 size-4 transition-all duration-300", klaar ? "scale-50 opacity-0 blur-[2px]" : "scale-100 opacity-100")}
        >
          <rect x="5.5" y="5.5" width="8" height="8" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 5.5V4.3A1.8 1.8 0 0 0 8.7 2.5H4.3a1.8 1.8 0 0 0-1.8 1.8v4.4a1.8 1.8 0 0 0 1.8 1.8h1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className={cn("absolute inset-0 size-4 text-emerald-500 transition-all duration-300", klaar ? "scale-100 opacity-100" : "scale-50 opacity-0 blur-[2px]")}
        >
          <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label && <span>{klaar ? copiedLabel : label}</span>}
      <span className="sr-only" aria-live="polite">
        {klaar ? copiedLabel : ""}
      </span>
    </button>
  );
}
