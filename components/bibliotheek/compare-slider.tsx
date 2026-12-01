"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Compare Slider
 *
 * Voor en na naast elkaar: sleep de greep (of gebruik de pijltjestoetsen) om
 * te vergelijken. Voor een redesign, een bewerkte foto of twee versies van
 * een ontwerp. Werkt met muis, touch en toetsenbord.
 */

export interface CompareSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Het "voor"-beeld (links). */
  before: React.ReactNode;
  /** Het "na"-beeld (rechts). */
  after: React.ReactNode;
  /** Startpositie in procent. */
  initial?: number;
  /** Labels in de hoeken. */
  beforeLabel?: string;
  afterLabel?: string;
}

export function CompareSlider({ before, after, initial = 50, beforeLabel = "Voor", afterLabel = "Na", className, ...props }: CompareSliderProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [plek, setPlek] = React.useState(initial);
  const slepen = React.useRef(false);

  const naar = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPlek(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className={cn("relative isolate select-none overflow-hidden rounded-3xl touch-pan-y", className)}
      onPointerDown={(e) => {
        slepen.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        naar(e.clientX);
      }}
      onPointerMove={(e) => slepen.current && naar(e.clientX)}
      onPointerUp={() => (slepen.current = false)}
      onPointerCancel={() => (slepen.current = false)}
      {...props}
    >
      <div className="absolute inset-0">{after}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - plek}% 0 0)` }}>
        {before}
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{beforeLabel}</span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">{afterLabel}</span>

      <div className="pointer-events-none absolute inset-y-0 w-px bg-white shadow-[0_0_12px_rgb(0_0_0/0.4)]" style={{ left: `${plek}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label="Vergelijk voor en na"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(plek)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPlek((p) => Math.max(0, p - 5));
          if (e.key === "ArrowRight") setPlek((p) => Math.min(100, p + 5));
        }}
        className="absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-white/70 bg-white/90 text-neutral-900 shadow-[0_10px_30px_-8px_rgb(0_0_0/0.5)] backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        style={{ left: `${plek}%` }}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m9 6-6 6 6 6" />
          <path d="m15 6 6 6-6 6" />
        </svg>
      </div>
    </div>
  );
}
