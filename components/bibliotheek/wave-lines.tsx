"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Wave Lines
 *
 * Tientallen horizontale lijnen die als een zijden doek golven, met een
 * bobbel die je cursor volgt. Doet denken aan hoogtelijnen of geluid. Eén
 * canvas, stopt buiten beeld en staat stil bij "beweging verminderen".
 */

export interface WaveLinesProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number;
  color?: string;
  /** Hoogte van de golven in px. */
  amplitude?: number;
  speed?: number;
}

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

export function WaveLines({ lines = 34, color = "#818cf8", amplitude = 18, speed = 1, className, children, ...props }: WaveLinesProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    const vak = c?.parentElement;
    if (!c || !ctx || !vak) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = naarRgb(color);
    let w = 0;
    let h = 0;
    let frame = 0;
    const muis = { x: -9999, y: -9999, kracht: 0, doel: 0 };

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
      muis.kracht += (muis.doel - muis.kracht) * 0.08;
      const tijd = (t / 1000) * speed;
      for (let l = 0; l < lines; l++) {
        const basisY = ((l + 1) / (lines + 1)) * h;
        const deel = l / lines;
        ctx.strokeStyle = `rgba(${rgb}, ${0.12 + 0.5 * Math.sin(deel * Math.PI)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const golf = Math.sin(x * 0.008 + tijd + deel * 3) * amplitude * 0.6 + Math.sin(x * 0.017 - tijd * 1.3 + deel * 5) * amplitude * 0.4;
          const d = Math.hypot(x - muis.x, basisY - muis.y);
          const bobbel = Math.exp(-(d * d) / (2 * 70 * 70)) * 34 * muis.kracht;
          const y = basisY + golf - bobbel;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };
    const loop = (t: number) => {
      teken(t);
      frame = requestAnimationFrame(loop);
    };
    const beweeg = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      muis.x = e.clientX - r.left;
      muis.y = e.clientY - r.top;
      muis.doel = 1;
    };
    const weg = () => {
      muis.doel = 0;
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
    vak.addEventListener("pointermove", beweeg);
    vak.addEventListener("pointerleave", weg);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      vak.removeEventListener("pointermove", beweeg);
      vak.removeEventListener("pointerleave", weg);
    };
  }, [lines, color, amplitude, speed]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
