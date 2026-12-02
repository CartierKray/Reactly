"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Ripple Dots
 *
 * Een stippenraster waar golven als rimpelingen in water doorheen trekken,
 * vanuit het midden of vanaf waar je klikt. Eén canvas, stopt buiten beeld
 * en staat stil bij "beweging verminderen".
 */

export interface RippleDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  spacing?: number;
  color?: string;
  speed?: number;
}

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

export function RippleDots({ spacing = 20, color = "#818cf8", speed = 1, className, children, ...props }: RippleDotsProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const bron = React.useRef<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = naarRgb(color);
    let w = 0;
    let h = 0;
    let frame = 0;

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const teken = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const o = bron.current ?? { x: w / 2, y: h / 2 };
      for (let x = spacing / 2; x < w; x += spacing) {
        for (let y = spacing / 2; y < h; y += spacing) {
          const d = Math.hypot(x - o.x, y - o.y);
          const golf = Math.pow(0.5 + 0.5 * Math.sin(d * 0.045 - t * 0.003 * speed), 3);
          ctx.fillStyle = `rgba(${rgb}, ${0.1 + golf * 0.75})`;
          ctx.beginPath();
          ctx.arc(x, y, 1 + golf * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const loop = (t: number) => {
      teken(t);
      frame = requestAnimationFrame(loop);
    };

    maat();
    teken(0);
    const ro = new ResizeObserver(() => {
      maat();
      teken(performance.now());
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
  }, [spacing, color, speed]);

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      onPointerDown={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        bron.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
