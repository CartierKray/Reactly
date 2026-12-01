"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Sparkles
 *
 * Een veld vol fonkelende sterretjes dat langzaam opstijgt, getekend op een
 * canvas: honderden deeltjes zonder honderden elementen. Scherp op elk
 * scherm, pauzeert buiten beeld en staat stil bij "beweging verminderen".
 * Zet hem in een element met `relative`.
 */

export interface SparklesProps extends React.CanvasHTMLAttributes<HTMLCanvasElement> {
  /** Deeltjes per 1.000 px² (0,5 is een flinke sterrenhemel). */
  density?: number;
  /** Kleur van de deeltjes. */
  color?: string;
  /** Kleinste en grootste straal in px. */
  minSize?: number;
  maxSize?: number;
  /** Snelheid van opstijgen en fonkelen (1 is rustig). */
  speed?: number;
}

type Deeltje = { x: number; y: number; r: number; vy: number; vx: number; fase: number; tempo: number };

export function Sparkles({ density = 0.5, color = "#ffffff", minSize = 0.4, maxSize = 1.5, speed = 1, className, ...props }: SparklesProps) {
  const ref = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let breed = 0;
    let hoog = 0;
    let deeltjes: Deeltje[] = [];
    let frame = 0;
    let zichtbaar = false;

    const nieuw = (opWillekeurigeHoogte: boolean): Deeltje => ({
      x: Math.random() * breed,
      y: opWillekeurigeHoogte ? Math.random() * hoog : hoog + 4,
      r: minSize + Math.random() * (maxSize - minSize),
      vy: -(0.05 + Math.random() * 0.25) * speed,
      vx: (Math.random() - 0.5) * 0.1 * speed,
      fase: Math.random() * Math.PI * 2,
      tempo: (0.01 + Math.random() * 0.04) * speed,
    });

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      breed = canvas.clientWidth;
      hoog = canvas.clientHeight;
      canvas.width = Math.round(breed * dpr);
      canvas.height = Math.round(hoog * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const aantal = Math.round(((breed * hoog) / 1000) * density);
      deeltjes = Array.from({ length: aantal }, () => nieuw(true));
      teken();
    };

    const teken = () => {
      ctx.clearRect(0, 0, breed, hoog);
      ctx.fillStyle = color;
      for (const d of deeltjes) {
        ctx.globalAlpha = 0.25 + 0.75 * ((Math.sin(d.fase) + 1) / 2);
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tik = () => {
      for (let i = 0; i < deeltjes.length; i++) {
        const d = deeltjes[i];
        d.x += d.vx;
        d.y += d.vy;
        d.fase += d.tempo;
        if (d.y < -4 || d.x < -4 || d.x > breed + 4) deeltjes[i] = nieuw(false);
      }
      teken();
      frame = zichtbaar ? requestAnimationFrame(tik) : 0;
    };

    const ro = new ResizeObserver(maat);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      zichtbaar = e.isIntersecting;
      if (zichtbaar && !frame && !rustig) frame = requestAnimationFrame(tik);
    });
    io.observe(canvas);
    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [density, color, minSize, maxSize, speed]);

  return <canvas ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} {...props} />;
}
