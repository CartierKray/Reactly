"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Download Button
 *
 * Een downloadknop die tijdens het downloaden een ring laat vollopen met het
 * percentage, en daarna groen wordt met een vinkje. Geef progress mee voor
 * echte voortgang, of laat hem zelf rustig vollopen voor een demo.
 */

export interface DownloadButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  label?: string;
  /** Echte voortgang van 0 tot 100; zonder dit loopt hij zelf vol. */
  progress?: number;
  onDownload?: () => void;
}

export function DownloadButton({ label = "Download PDF", progress, onDownload, className, ...props }: DownloadButtonProps) {
  const [staat, setStaat] = React.useState<"klaar" | "bezig" | "gedaan">("klaar");
  const [eigen, setEigen] = React.useState(0);
  const deel = progress ?? eigen;

  React.useEffect(() => {
    if (staat !== "bezig" || progress !== undefined) return;
    const t = window.setInterval(() => setEigen((p) => Math.min(100, p + 4 + Math.random() * 9)), 120);
    return () => window.clearInterval(t);
  }, [staat, progress]);

  React.useEffect(() => {
    if (staat !== "bezig" || deel < 100) return;
    const t = window.setTimeout(() => setStaat("gedaan"), 250);
    const t2 = window.setTimeout(() => {
      setStaat("klaar");
      setEigen(0);
    }, 2800);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, [staat, deel]);

  return (
    <button
      type="button"
      onClick={() => {
        if (staat !== "klaar") return;
        setEigen(0);
        setStaat("bezig");
        onDownload?.();
      }}
      aria-live="polite"
      className={cn(
        "inline-flex h-11 min-w-44 items-center justify-center gap-2.5 rounded-xl px-5 text-sm font-semibold transition-colors duration-500",
        staat === "gedaan" ? "bg-emerald-500 text-white" : "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90",
        className,
      )}
      {...props}
    >
      {staat === "klaar" && (
        <>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
          </svg>
          {label}
        </>
      )}
      {staat === "bezig" && (
        <>
          <svg viewBox="0 0 20 20" className="size-5 -rotate-90" aria-hidden>
            <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
            <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - deel} className="transition-[stroke-dashoffset] duration-150" />
          </svg>
          <span className="tabular-nums">{Math.round(deel)}%</span>
        </>
      )}
      {staat === "gedaan" && (
        <>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          Gedownload
        </>
      )}
    </button>
  );
}
