"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Interactive Dots
 *
 * Een rustig stippenraster dat tot leven komt rond je cursor: stippen
 * groeien, kleuren mee en wijken opzij, en veren daarna terug. Eén canvas
 * dat alleen tekent als er iets beweegt.
 */

export interface InteractiveDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Afstand tussen stippen in px. */
  spacing?: number;
  color?: string;
  /** Kleur rond de cursor. */
  activeColor?: string;
  /** Bereik van de cursor in px. */
  radius?: number;
}

const naarRgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

export function InteractiveDots({ spacing = 22, color = "#a3a3a3", activeColor = "#6366f1", radius = 140, className, children, ...props }: InteractiveDotsProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    const vak = c?.parentElement;
    if (!c || !ctx || !vak) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const basis = naarRgb(color);
    const actief = naarRgb(activeColor);
    let w = 0;
    let h = 0;
    let stippen: { x: number; y: number; ox: number; oy: number; k: number }[] = [];
    let muis: { x: number; y: number } | null = null;
    let frame = 0;

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stippen = [];
      for (let x = spacing / 2; x < w; x += spacing) for (let y = spacing / 2; y < h; y += spacing) stippen.push({ x, y, ox: 0, oy: 0, k: 0 });
    };
    const teken = () => {
      frame = 0;
      ctx.clearRect(0, 0, w, h);
      let bezig = false;
      for (const s of stippen) {
        let doelK = 0;
        let doelX = 0;
        let doelY = 0;
        if (muis && !rust) {
          const dx = s.x - muis.x;
          const dy = s.y - muis.y;
          const d = Math.hypot(dx, dy);
          if (d < radius) {
            const k = 1 - d / radius;
            doelK = k * k * (3 - 2 * k);
            doelX = (dx / (d || 1)) * doelK * 10;
            doelY = (dy / (d || 1)) * doelK * 10;
          }
        }
        s.k += (doelK - s.k) * 0.18;
        s.ox += (doelX - s.ox) * 0.18;
        s.oy += (doelY - s.oy) * 0.18;
        if (Math.abs(s.k - doelK) > 0.005 || Math.abs(s.ox - doelX) > 0.05) bezig = true;
        const m = (i: number) => Math.round(basis[i] + (actief[i] - basis[i]) * s.k);
        ctx.fillStyle = `rgba(${m(0)}, ${m(1)}, ${m(2)}, ${0.35 + s.k * 0.65})`;
        ctx.beginPath();
        ctx.arc(s.x + s.ox, s.y + s.oy, 1.2 + s.k * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      if (bezig || muis) frame = requestAnimationFrame(teken);
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(teken);
    };
    const beweeg = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      muis = { x: e.clientX - r.left, y: e.clientY - r.top };
      plan();
    };
    const weg = () => {
      muis = null;
      plan();
    };

    maat();
    teken();
    const ro = new ResizeObserver(() => {
      maat();
      plan();
    });
    ro.observe(c);
    vak.addEventListener("pointermove", beweeg);
    vak.addEventListener("pointerleave", weg);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      vak.removeEventListener("pointermove", beweeg);
      vak.removeEventListener("pointerleave", weg);
    };
  }, [spacing, color, activeColor, radius]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
