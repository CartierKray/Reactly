"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Snowfall
 *
 * Zachte sneeuw die naar beneden dwarrelt, met vlokken in verschillende
 * maten, snelheden en een beetje wind. Mooi voor een winteractie of een
 * feestelijke header. Eén canvas, stopt buiten beeld.
 */

export interface SnowfallProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal vlokken per 10.000 px². */
  density?: number;
  color?: string;
  /** Wind naar rechts (positief) of links (negatief). */
  wind?: number;
}

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

type Vlok = { x: number; y: number; r: number; v: number; fase: number; a: number };

export function Snowfall({ density = 1.1, color = "#ffffff", wind = 0.3, className, children, ...props }: SnowfallProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = naarRgb(color);
    let w = 0;
    let h = 0;
    let vlokken: Vlok[] = [];
    let frame = 0;

    const nieuw = (boven: boolean): Vlok => {
      const r = Math.random() * 2.2 + 0.6;
      return { x: Math.random() * w, y: boven ? -10 : Math.random() * h, r, v: 0.3 + r * 0.35, fase: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.6 };
    };
    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const b = c.getBoundingClientRect();
      w = b.width;
      h = b.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vlokken = Array.from({ length: Math.round(((w * h) / 10000) * density) }, () => nieuw(false));
    };
    const teken = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of vlokken) {
        ctx.fillStyle = `rgba(${rgb}, ${f.a})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = (t: number) => {
      for (let i = 0; i < vlokken.length; i++) {
        const f = vlokken[i];
        f.y += f.v;
        f.x += wind * f.v + Math.sin(t / 1200 + f.fase) * 0.35;
        if (f.y > h + 5 || f.x > w + 10 || f.x < -10) vlokken[i] = nieuw(true);
      }
      teken();
      frame = requestAnimationFrame(loop);
    };

    maat();
    teken();
    const ro = new ResizeObserver(() => {
      maat();
      teken();
    });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting && !rust) frame = requestAnimationFrame(loop);
    });
    io.observe(c);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, color, wind]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-10 size-full" />
      {children}
    </div>
  );
}
