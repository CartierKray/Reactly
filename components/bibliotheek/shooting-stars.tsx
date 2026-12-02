"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Shooting Stars
 *
 * Een nachthemel met zacht twinkelende sterren en af en toe een vallende
 * ster met een gloeiende staart. Eén canvas, stopt buiten beeld en toont
 * alleen de sterren bij "beweging verminderen".
 */

export interface ShootingStarsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur van de vallende sterren. */
  color?: string;
  /** Kleur van de staart. */
  trailColor?: string;
  /** Gemiddelde tijd tussen twee vallende sterren, in ms. */
  frequency?: number;
  /** Aantal vaste sterren per 10.000 px². */
  density?: number;
}

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

type Vallend = { x: number; y: number; hoek: number; snelheid: number; lengte: number; leven: number };

export function ShootingStars({ color = "#ffffff", trailColor = "#818cf8", frequency = 1800, density = 1.4, className, children, ...props }: ShootingStarsProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kop = naarRgb(color);
    const staart = naarRgb(trailColor);
    let w = 0;
    let h = 0;
    let sterren: { x: number; y: number; r: number; fase: number }[] = [];
    let vallend: Vallend[] = [];
    let volgende = 0;
    let frame = 0;

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sterren = Array.from({ length: Math.round(((w * h) / 10000) * density) }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.1 + 0.2, fase: Math.random() * Math.PI * 2 }));
    };
    const teken = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of sterren) {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + 0.45 * (0.5 + 0.5 * Math.sin(t / 900 + s.fase))})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const v of vallend) {
        const dx = Math.cos(v.hoek);
        const dy = Math.sin(v.hoek);
        const g = ctx.createLinearGradient(v.x, v.y, v.x - dx * v.lengte, v.y - dy * v.lengte);
        g.addColorStop(0, `rgba(${kop}, ${v.leven})`);
        g.addColorStop(0.2, `rgba(${staart}, ${v.leven * 0.7})`);
        g.addColorStop(1, `rgba(${staart}, 0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(v.x, v.y);
        ctx.lineTo(v.x - dx * v.lengte, v.y - dy * v.lengte);
        ctx.stroke();
      }
    };
    const loop = (t: number) => {
      if (t > volgende) {
        const hoek = (Math.PI / 180) * (25 + Math.random() * 20);
        vallend.push({ x: Math.random() * w * 0.8, y: Math.random() * h * 0.3, hoek, snelheid: 7 + Math.random() * 6, lengte: 80 + Math.random() * 80, leven: 1 });
        volgende = t + frequency * (0.5 + Math.random());
      }
      vallend = vallend.filter((v) => {
        v.x += Math.cos(v.hoek) * v.snelheid;
        v.y += Math.sin(v.hoek) * v.snelheid;
        if (v.x > w * 0.7 || v.y > h * 0.7) v.leven -= 0.03;
        return v.leven > 0 && v.x < w + 200 && v.y < h + 200;
      });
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
  }, [color, trailColor, frequency, density]);

  return (
    <div className={cn("relative isolate overflow-hidden bg-[#05060d]", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
