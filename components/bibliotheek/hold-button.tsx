"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hold Button
 *
 * Voor acties die je niet per ongeluk wilt doen: houd de knop vast en hij
 * vult zich, laat je eerder los dan loopt hij terug. Werkt met muis, touch
 * en met Spatie of Enter ingedrukt houden.
 */

export interface HoldButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  onConfirm?: () => void;
  /** Hoe lang vasthouden, in ms. */
  duration?: number;
  label?: string;
  doneLabel?: string;
  tone?: "danger" | "neutral";
}

export function HoldButton({ onConfirm, duration = 1400, label = "Houd vast om te verwijderen", doneLabel = "Verwijderd", tone = "danger", className, ...props }: HoldButtonProps) {
  const [vast, setVast] = React.useState(false);
  const [klaar, setKlaar] = React.useState(false);
  const timer = React.useRef<number>();

  const begin = () => {
    if (klaar) return;
    setVast(true);
    timer.current = window.setTimeout(() => {
      setKlaar(true);
      setVast(false);
      onConfirm?.();
      window.setTimeout(() => setKlaar(false), 2200);
    }, duration);
  };
  const stop = () => {
    window.clearTimeout(timer.current);
    setVast(false);
  };

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const vol = vast || klaar;
  const overgang = `${vast ? duration : 300}ms ${vast ? "linear" : "ease-out"}`;
  const inhoud = (
    <>
      {klaar ? (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
        </svg>
      )}
      {klaar ? doneLabel : label}
    </>
  );

  return (
    <button
      type="button"
      onPointerDown={begin}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          begin();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") stop();
      }}
      className={cn(
        "relative isolate inline-flex h-11 touch-none select-none items-center justify-center gap-2 overflow-hidden rounded-xl border px-5 text-sm font-semibold",
        tone === "danger" ? "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400" : "border-neutral-200 bg-white text-neutral-900 dark:border-white/10 dark:bg-neutral-900 dark:text-white",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn("absolute inset-0 -z-10 origin-left", tone === "danger" ? "bg-red-500" : "bg-neutral-950 dark:bg-white")}
        style={{ transform: `scaleX(${vol ? 1 : 0})`, transition: `transform ${overgang}` }}
      />
      <span className="inline-flex items-center gap-2">{inhoud}</span>
      <span
        aria-hidden
        className={cn("absolute inset-0 flex items-center justify-center gap-2", tone === "danger" ? "text-white" : "text-white dark:text-neutral-950")}
        style={{ clipPath: `inset(0 ${vol ? 0 : 100}% 0 0)`, transition: `clip-path ${overgang}` }}
      >
        {inhoud}
      </span>
    </button>
  );
}
