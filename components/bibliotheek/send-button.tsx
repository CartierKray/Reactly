"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Send Button
 *
 * Een verstuurknop waarvan het papieren vliegtuigje wegvliegt, waarna de
 * knop groen kleurt met een vinkje. Geef onSend mee (mag async zijn): bij
 * een fout valt de knop gewoon terug.
 */

export interface SendButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  onSend?: () => void | Promise<void>;
  label?: string;
  sentLabel?: string;
}

export function SendButton({ onSend, label = "Versturen", sentLabel = "Verzonden", className, ...props }: SendButtonProps) {
  const [staat, setStaat] = React.useState<"klaar" | "bezig" | "verzonden">("klaar");

  const klik = async () => {
    if (staat !== "klaar") return;
    setStaat("bezig");
    try {
      await Promise.all([onSend?.(), new Promise((r) => setTimeout(r, 900))]);
    } catch {
      setStaat("klaar");
      return;
    }
    setStaat("verzonden");
    window.setTimeout(() => setStaat("klaar"), 2400);
  };

  return (
    <button
      type="button"
      onClick={klik}
      aria-live="polite"
      aria-busy={staat === "bezig"}
      className={cn(
        "relative inline-flex h-11 min-w-36 items-center justify-center gap-2 overflow-hidden rounded-xl px-5 text-sm font-semibold transition-colors duration-500",
        staat === "verzonden" ? "bg-emerald-500 text-white" : "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90",
        className,
      )}
      {...props}
    >
      {staat === "verzonden" ? (
        <span key="ok" className="inline-flex items-center gap-2 motion-safe:animate-send-in">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          {sentLabel}
        </span>
      ) : (
        <span key="go" className="inline-flex items-center gap-2">
          <svg viewBox="0 0 24 24" className={cn("size-4", staat === "bezig" && "motion-safe:animate-send-fly")} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
            <path d="M21 3 3 10.5l7.5 3L21 3Z" />
            <path d="m21 3-7.5 18-3-7.5" />
          </svg>
          <span className={cn("transition-opacity duration-300", staat === "bezig" && "opacity-60")}>{staat === "bezig" ? "Bezig…" : label}</span>
        </span>
      )}
    </button>
  );
}
