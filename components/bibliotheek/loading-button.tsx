"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Loading Button
 *
 * Een knop met drie standen: klaar, bezig (spinner) en gelukt (vinkje), die
 * soepel in elkaar overlopen. Geef een async onClick mee; mislukt die, dan
 * schudt de knop even.
 */

export interface LoadingButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  onClick?: () => Promise<unknown> | void;
  /** Tekst als het gelukt is. */
  successText?: string;
}

export function LoadingButton({ onClick, successText = "Gelukt", className, children, disabled, ...props }: LoadingButtonProps) {
  const [stand, setStand] = React.useState<"klaar" | "bezig" | "gelukt" | "fout">("klaar");

  const klik = async () => {
    if (stand !== "klaar") return;
    setStand("bezig");
    try {
      await onClick?.();
      setStand("gelukt");
      window.setTimeout(() => setStand("klaar"), 1800);
    } catch {
      setStand("fout");
      window.setTimeout(() => setStand("klaar"), 700);
    }
  };

  return (
    <button
      type="button"
      onClick={klik}
      disabled={disabled}
      aria-busy={stand === "bezig"}
      className={cn(
        "relative inline-flex h-12 min-w-36 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-medium text-white transition-[background-color,transform] duration-300 disabled:opacity-60",
        stand === "gelukt" ? "bg-emerald-500" : "bg-neutral-950 dark:bg-white dark:text-neutral-950",
        stand === "fout" && "animate-[lb-schud_0.4s]",
        className,
      )}
      {...props}
    >
      <span className={cn("inline-flex items-center gap-2 transition-all duration-300", stand === "klaar" || stand === "fout" ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0")}>{children}</span>
      <span className={cn("absolute inset-0 grid place-items-center transition-all duration-300", stand === "bezig" ? "opacity-100" : "translate-y-6 opacity-0")}>
        <svg viewBox="0 0 24 24" className="size-5 animate-spin" aria-hidden>
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      <span className={cn("absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300", stand === "gelukt" ? "opacity-100" : "translate-y-6 opacity-0")}>
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
          <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {successText}
      </span>
      <span className="sr-only" aria-live="polite">
        {stand === "bezig" ? "Bezig" : stand === "gelukt" ? successText : ""}
      </span>
      <style>{`@keyframes lb-schud { 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }`}</style>
    </button>
  );
}
