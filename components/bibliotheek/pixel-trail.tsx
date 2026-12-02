"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Pixel Trail
 *
 * Een onzichtbaar raster waarin de vakjes onder je cursor oplichten en
 * langzaam uitdoven, zodat je een spoor van pixels trekt. Snelle bewegingen
 * worden netjes doorgetrokken. Eén canvas dat alleen tekent als het nodig is.
 */

export interface PixelTrailProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grootte van een vakje in px. */
  pixelSize?: number;
  color?: string;
  /** Tijd tot een vakje uitgedoofd is, in ms. */
  fade?: number;
}

export function PixelTrail({ pixelSize = 22, color = "#6366f1", fade = 900, className, children, ...props }: PixelTrailProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    const vak = c?.parentElement;
    if (!c || !ctx || !vak || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const actief = new Map<string, number>();
    let w = 0;
    let h = 0;
    let vorige: { x: number; y: number } | null = null;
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
      frame = 0;
      const nu = performance.now();
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      actief.forEach((t, sleutel) => {
        const leeftijd = (nu - t) / fade;
        if (leeftijd >= 1) {
          actief.delete(sleutel);
          return;
        }
        const [i, j] = sleutel.split(",").map(Number);
        ctx.globalAlpha = Math.pow(1 - leeftijd, 1.6);
        ctx.fillRect(i * pixelSize, j * pixelSize, pixelSize - 1, pixelSize - 1);
      });
      ctx.globalAlpha = 1;
      if (actief.size) frame = requestAnimationFrame(teken);
    };
    const markeer = (x: number, y: number) => actief.set(`${Math.floor(x / pixelSize)},${Math.floor(y / pixelSize)}`, performance.now());
    const beweeg = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (vorige) {
        const stappen = Math.ceil(Math.hypot(p.x - vorige.x, p.y - vorige.y) / (pixelSize / 2));
        for (let s = 1; s <= stappen; s++) markeer(vorige.x + ((p.x - vorige.x) * s) / stappen, vorige.y + ((p.y - vorige.y) * s) / stappen);
      } else markeer(p.x, p.y);
      vorige = p;
      if (!frame) frame = requestAnimationFrame(teken);
    };
    const weg = () => {
      vorige = null;
    };

    maat();
    const ro = new ResizeObserver(maat);
    ro.observe(c);
    vak.addEventListener("pointermove", beweeg);
    vak.addEventListener("pointerleave", weg);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      vak.removeEventListener("pointermove", beweeg);
      vak.removeEventListener("pointerleave", weg);
    };
  }, [pixelSize, color, fade]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
