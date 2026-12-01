"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Wavy Background
 *
 * Lagen zachte golven die traag over elkaar heen deinen, getekend op één
 * canvas. Scherp op elk scherm, stopt buiten beeld en staat stil bij
 * "beweging verminderen". Zet je content er gewoon in.
 */

export interface WavyBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur per golf. */
  colors?: string[];
  /** Dikte van een golf in px. */
  waveWidth?: number;
  /** Vervaging van de golven in px. */
  blur?: number;
  /** Snelheid (1 is rustig). */
  speed?: number;
  /** Doorzichtigheid van de golven, van 0 tot 1. */
  waveOpacity?: number;
}

export function WavyBackground({
  colors = ["#38bdf8", "#818cf8", "#c084fc", "#e879f9", "#22d3ee"],
  waveWidth = 50,
  blur = 10,
  speed = 1,
  waveOpacity = 0.5,
  className,
  children,
  ...props
}: WavyBackgroundProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const kleuren = colors.join("|");

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const lijst = kleuren.split("|");
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let t = 0;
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

    const teken = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = waveOpacity;
      ctx.lineWidth = waveWidth;
      ctx.lineCap = "round";
      lijst.forEach((kleur, i) => {
        ctx.beginPath();
        ctx.strokeStyle = kleur;
        const basis = h * 0.5 + (i - (lijst.length - 1) / 2) * waveWidth * 0.45;
        for (let x = -20; x <= w + 20; x += 6) {
          const y = basis + Math.sin(x * 0.0035 + t * 0.9 + i * 1.7) * h * 0.1 + Math.sin(x * 0.009 - t * 0.6 + i * 0.8) * h * 0.04;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    };

    const loop = () => {
      t += 0.005 * speed;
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
  }, [kleuren, waveWidth, waveOpacity, speed]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" style={{ filter: `blur(${blur}px)` }} />
      {children}
    </div>
  );
}
