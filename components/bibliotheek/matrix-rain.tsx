"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Matrix Rain
 *
 * Kolommen vallende tekens met een felle kop en een vervagend spoor, de
 * klassieke digitale regen. Eén canvas met een eigen achtergrondkleur,
 * stopt buiten beeld en staat stil bij "beweging verminderen".
 */

export interface MatrixRainProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  /** Achtergrondkleur (hex); het spoor vervaagt hierin. */
  background?: string;
  /** Lettergrootte in px. */
  fontSize?: number;
  /** Beelden per seconde. */
  fps?: number;
}

const TEKENS = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789REACTLY<>/{}=+";

export function MatrixRain({ color = "#22c55e", background = "#030806", fontSize = 15, fps = 22, className, children, ...props }: MatrixRainProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let druppels: number[] = [];
    let frame = 0;
    let vorige = 0;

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
      druppels = Array.from({ length: Math.ceil(w / fontSize) }, () => Math.floor((Math.random() * -h) / fontSize));
    };
    const stap = () => {
      ctx.fillStyle = `${background}1f`;
      ctx.fillRect(0, 0, w, h);
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      druppels.forEach((y, i) => {
        const teken = TEKENS[Math.floor(Math.random() * TEKENS.length)];
        const x = i * fontSize;
        ctx.fillStyle = "#e9ffe9";
        ctx.fillText(teken, x, y * fontSize);
        ctx.fillStyle = color;
        ctx.fillText(TEKENS[Math.floor(Math.random() * TEKENS.length)], x, (y - 1) * fontSize);
        druppels[i] = y * fontSize > h && Math.random() > 0.975 ? 0 : y + 1;
      });
    };
    const loop = (t: number) => {
      frame = requestAnimationFrame(loop);
      if (t - vorige < 1000 / fps) return;
      vorige = t;
      stap();
    };

    maat();
    if (rust) for (let i = 0; i < 60; i++) stap();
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
  }, [color, background, fontSize, fps]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={{ background }} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
