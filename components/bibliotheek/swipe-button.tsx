"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Swipe Button
 *
 * Schuif om te bevestigen, zoals bij betalen in een app. De knop veert
 * terug als je niet ver genoeg komt; over de streep kleurt de baan groen.
 * Met het toetsenbord bevestig je met Enter of Spatie.
 */

export interface SwipeButtonProps {
  onConfirm?: () => void;
  label?: string;
  doneLabel?: string;
  className?: string;
}

const KNOP = 48;

export function SwipeButton({ onConfirm, label = "Schuif om te bevestigen", doneLabel = "Bevestigd", className }: SwipeButtonProps) {
  const baan = React.useRef<HTMLDivElement>(null);
  const start = React.useRef(0);
  const [x, setX] = React.useState(0);
  const [sleept, setSleept] = React.useState(false);
  const [klaar, setKlaar] = React.useState(false);

  const max = () => (baan.current ? baan.current.clientWidth - KNOP - 8 : 0);
  const bevestig = () => {
    setKlaar(true);
    setX(max());
    onConfirm?.();
    window.setTimeout(() => {
      setKlaar(false);
      setX(0);
    }, 2400);
  };
  const veer = sleept ? "none" : "transform 450ms cubic-bezier(0.3,1.25,0.5,1), width 450ms cubic-bezier(0.3,1.25,0.5,1)";
  const deel = x / (max() || 1);

  return (
    <div ref={baan} className={cn("relative h-14 w-full max-w-xs select-none overflow-hidden rounded-2xl bg-neutral-100 p-1 dark:bg-white/[0.07]", className)}>
      <span aria-hidden className="absolute inset-y-1 left-1 rounded-xl bg-emerald-500" style={{ width: x + KNOP, opacity: klaar ? 1 : deel, transition: veer }} />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 grid place-items-center bg-[linear-gradient(110deg,#a3a3a3_35%,#262626_50%,#a3a3a3_65%)] bg-[length:250%_100%] bg-clip-text pl-10 text-sm font-medium text-transparent motion-safe:animate-swipe-shine dark:bg-[linear-gradient(110deg,rgba(255,255,255,0.35)_35%,#fff_50%,rgba(255,255,255,0.35)_65%)]"
        style={{ opacity: klaar ? 0 : 1 - deel }}
      >
        {label}
      </span>
      {klaar && <span className="absolute inset-0 grid place-items-center pr-10 text-sm font-semibold text-white">{doneLabel}</span>}
      <button
        type="button"
        aria-label={klaar ? doneLabel : label}
        onClick={(e) => {
          if (e.detail === 0 && !klaar) bevestig();
        }}
        onPointerDown={(e) => {
          if (klaar) return;
          start.current = e.clientX - x;
          setSleept(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (sleept) setX(Math.min(max(), Math.max(0, e.clientX - start.current)));
        }}
        onPointerUp={() => {
          if (!sleept) return;
          setSleept(false);
          if (x > max() * 0.85) bevestig();
          else setX(0);
        }}
        className="relative z-10 grid size-12 cursor-grab touch-none place-items-center rounded-xl bg-white text-neutral-900 shadow-md active:cursor-grabbing dark:bg-neutral-800 dark:text-white"
        style={{ transform: `translateX(${x}px)`, transition: veer }}
      >
        {klaar ? (
          <svg viewBox="0 0 24 24" className="size-5 text-emerald-600 dark:text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m6 17 5-5-5-5M13 17l5-5-5-5" />
          </svg>
        )}
      </button>
    </div>
  );
}
