"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Particle Network
 *
 * Punten die traag zweven en lijnen trekken naar hun buren, met je muis als
 * extra knooppunt: het netwerk reikt naar je cursor. Eén canvas, stopt buiten
 * beeld en staat stil bij "beweging verminderen".
 */

export interface ParticleNetworkProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal punten (schaalt mee met het oppervlak). */
  density?: number;
  /** Kleur van punten en lijnen. */
  color?: string;
  /** Maximale afstand voor een verbinding in px. */
  linkDistance?: number;
}

type Punt = { x: number; y: number; vx: number; vy: number };

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

export function ParticleNetwork({ density = 1, color = "#818cf8", linkDistance = 130, className, children, ...props }: ParticleNetworkProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const muis = React.useRef<{ x: number; y: number } | null>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = naarRgb(color);
    let w = 0;
    let h = 0;
    let frame = 0;
    let punten: Punt[] = [];

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const aantal = Math.round(((w * h) / 14000) * density);
      punten = Array.from({ length: aantal }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35 }));
    };

    const teken = (beweeg: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const alle = muis.current ? [...punten, { ...muis.current, vx: 0, vy: 0 }] : punten;
      for (const p of punten) {
        if (beweeg) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
      }
      for (let i = 0; i < alle.length; i++) {
        for (let j = i + 1; j < alle.length; j++) {
          const a = alle[i];
          const b = alle[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDistance) {
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / linkDistance) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = `rgba(${rgb}, 0.9)`;
      for (const p of punten) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      teken(true);
      frame = requestAnimationFrame(loop);
    };

    maat();
    teken(false);
    const ro = new ResizeObserver(() => {
      maat();
      teken(false);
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
  }, [density, color, linkDistance]);

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        muis.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      }}
      onPointerLeave={() => {
        muis.current = null;
      }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
