"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Flickering Grid
 *
 * Een raster van kleine vakjes die willekeurig oplichten en uitdoven, als
 * een levend schermpje achter je content. Eén canvas, scherp op elk scherm,
 * stopt buiten beeld en staat stil bij "beweging verminderen".
 */

export interface FlickeringGridProps extends React.HTMLAttributes<HTMLDivElement> {
  squareSize?: number;
  gap?: number;
  color?: string;
  maxOpacity?: number;
  /** Kans per seconde dat een vakje van helderheid wisselt. */
  flickerChance?: number;
}

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

export function FlickeringGrid({ squareSize = 4, gap = 6, color = "#6366f1", maxOpacity = 0.35, flickerChance = 0.3, className, children, ...props }: FlickeringGridProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = naarRgb(color);
    const stap = squareSize + gap;
    let kolommen = 0;
    let rijen = 0;
    let helder = new Float32Array(0);
    let frame = 0;
    let vorige = 0;

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      c.width = Math.max(1, Math.round(r.width * dpr));
      c.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      kolommen = Math.ceil(r.width / stap);
      rijen = Math.ceil(r.height / stap);
      helder = new Float32Array(kolommen * rijen).map(() => Math.random() * maxOpacity);
    };
    const teken = () => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (let i = 0; i < kolommen; i++) {
        for (let j = 0; j < rijen; j++) {
          ctx.fillStyle = `rgba(${rgb}, ${helder[i * rijen + j]})`;
          ctx.fillRect(i * stap, j * stap, squareSize, squareSize);
        }
      }
    };
    const loop = (t: number) => {
      const dt = vorige ? (t - vorige) / 1000 : 0;
      vorige = t;
      const kans = flickerChance * dt;
      for (let k = 0; k < helder.length; k++) if (Math.random() < kans) helder[k] = Math.random() * maxOpacity;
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
      vorige = 0;
      if (e.isIntersecting && !rust) frame = requestAnimationFrame(loop);
    });
    io.observe(c);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
    };
  }, [squareSize, gap, color, maxOpacity, flickerChance]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
