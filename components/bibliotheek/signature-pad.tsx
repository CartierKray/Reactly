"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Signature Pad
 *
 * Een vak om met muis, vinger of stylus een handtekening te zetten, met
 * vloeiende lijnen die dikker worden bij langzaam schrijven. Wissen en
 * ongedaan maken; onChange geeft de handtekening als PNG (data-url).
 */

export interface SignaturePadProps {
  label?: string;
  color?: string;
  onChange?: (dataUrl: string | null) => void;
  className?: string;
}

type Punt = { x: number; y: number; t: number };

export function SignaturePad({ label = "Handtekening", color = "#111827", onChange, className }: SignaturePadProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const lijnen = React.useRef<Punt[][]>([]);
  const [leeg, setLeeg] = React.useState(true);

  const teken = React.useCallback(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = c.getBoundingClientRect();
    if (c.width !== Math.round(r.width * dpr)) {
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, r.width, r.height);
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const lijn of lijnen.current) {
      for (let i = 1; i < lijn.length; i++) {
        const a = lijn[i - 1];
        const b = lijn[i];
        const snelheid = Math.hypot(b.x - a.x, b.y - a.y) / Math.max(1, b.t - a.t);
        ctx.lineWidth = Math.max(1.2, Math.min(3.6, 3.6 - snelheid * 1.4));
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }, [color]);

  React.useEffect(() => {
    teken();
    const ro = new ResizeObserver(teken);
    if (canvas.current) ro.observe(canvas.current);
    return () => ro.disconnect();
  }, [teken]);

  const meld = () => {
    const niks = lijnen.current.length === 0;
    setLeeg(niks);
    onChange?.(niks ? null : (canvas.current?.toDataURL("image/png") ?? null));
  };
  const punt = (e: React.PointerEvent<HTMLCanvasElement>): Punt => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp };
  };

  return (
    <div className={cn("w-full max-w-md", className)}>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-neutral-800 dark:text-white/85">{label}</span>
        <div className="flex gap-1">
          <button
            type="button"
            disabled={leeg}
            onClick={() => {
              lijnen.current.pop();
              teken();
              meld();
            }}
            className="h-7 rounded-lg px-2 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 disabled:opacity-40 dark:text-white/60 dark:hover:bg-white/10"
          >
            Ongedaan maken
          </button>
          <button
            type="button"
            disabled={leeg}
            onClick={() => {
              lijnen.current = [];
              teken();
              meld();
            }}
            className="h-7 rounded-lg px-2 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 disabled:opacity-40 dark:text-white/60 dark:hover:bg-white/10"
          >
            Wissen
          </button>
        </div>
      </div>
      <div className="relative rounded-2xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-100">
        <canvas
          ref={canvas}
          aria-label={`${label}: teken hier met muis of vinger`}
          className="block h-44 w-full cursor-crosshair touch-none"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            lijnen.current.push([punt(e)]);
          }}
          onPointerMove={(e) => {
            const lijn = lijnen.current[lijnen.current.length - 1];
            if (!lijn || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
            lijn.push(punt(e));
            teken();
          }}
          onPointerUp={() => meld()}
        />
        <div aria-hidden className="pointer-events-none absolute inset-x-6 bottom-10 border-b border-dashed border-neutral-300" />
        {leeg && <span className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-xs text-neutral-400">Zet hier je handtekening</span>}
      </div>
    </div>
  );
}
