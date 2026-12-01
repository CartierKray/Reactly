"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Vortex
 *
 * Honderden deeltjes die in een draaikolk naar het midden spiralen en
 * zachte sporen achterlaten. Eén canvas, scherp op elk scherm, stopt buiten
 * beeld en staat stil bij "beweging verminderen".
 */

export interface VortexProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal deeltjes. */
  count?: number;
  /** Basistint (0-360) van de kleuren. */
  baseHue?: number;
  /** Hoe ver de tint uitwaaiert. */
  hueRange?: number;
  /** Snelheid (1 is rustig). */
  speed?: number;
  /** Achtergrondkleur van het canvas. */
  background?: string;
}

type Deeltje = { hoek: number; straal: number; snelheid: number; tint: number; dikte: number };

export function Vortex({ count = 520, baseHue = 230, hueRange = 110, speed = 1, background = "#05060a", className, children, ...props }: VortexProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    const max = () => Math.hypot(w, h) / 2;
    const nieuw = (verspreid = false): Deeltje => ({
      hoek: Math.random() * Math.PI * 2,
      straal: verspreid ? Math.random() * max() : max() * (0.7 + Math.random() * 0.4),
      snelheid: 0.6 + Math.random() * 1.4,
      tint: baseHue + Math.random() * hueRange,
      dikte: 0.6 + Math.random() * 1.6,
    });
    let deeltjes: Deeltje[] = [];

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);
      deeltjes = Array.from({ length: count }, () => nieuw(true));
    };

    const stap = (beweeg: boolean) => {
      ctx.fillStyle = `${background}26`;
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      for (const d of deeltjes) {
        const x0 = cx + Math.cos(d.hoek) * d.straal;
        const y0 = cy + Math.sin(d.hoek) * d.straal * 0.62;
        if (beweeg) {
          d.hoek += (0.004 + 0.9 / Math.max(40, d.straal)) * d.snelheid * speed;
          d.straal -= 0.35 * d.snelheid * speed;
          if (d.straal < 6) Object.assign(d, nieuw());
        }
        const x1 = cx + Math.cos(d.hoek) * d.straal;
        const y1 = cy + Math.sin(d.hoek) * d.straal * 0.62;
        const licht = 55 + (1 - d.straal / max()) * 25;
        ctx.strokeStyle = `hsla(${d.tint}, 90%, ${licht}%, ${0.35 + (1 - d.straal / max()) * 0.6})`;
        ctx.lineWidth = d.dikte;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
    };

    const loop = () => {
      stap(true);
      frame = requestAnimationFrame(loop);
    };

    maat();
    for (let i = 0; i < 40; i++) stap(true);
    const ro = new ResizeObserver(maat);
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
  }, [count, baseHue, hueRange, speed, background]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={{ background }} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
