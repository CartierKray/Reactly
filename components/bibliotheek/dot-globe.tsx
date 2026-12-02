"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Dot Globe
 *
 * Een draaiende wereldbol van stippen met gloeiende markeringen die
 * pulseren, op een canvas. Sleep om zelf te draaien. Stippen aan de
 * achterkant vervagen, dus de bol heeft echte diepte. Stopt buiten beeld.
 */

export interface DotGlobeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal stippen. */
  dots?: number;
  color?: string;
  markers?: { lat: number; lng: number }[];
  markerColor?: string;
  /** Draaisnelheid (0 = stil). */
  speed?: number;
}

const naarRgb = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
};

const STANDAARD = [
  { lat: 52.37, lng: 4.9 },
  { lat: 40.71, lng: -74 },
  { lat: 35.68, lng: 139.69 },
  { lat: -33.87, lng: 151.21 },
  { lat: 1.35, lng: 103.82 },
];

export function DotGlobe({ dots = 1100, color = "#94a3b8", markers = STANDAARD, markerColor = "#6366f1", speed = 1, className, ...props }: DotGlobeProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const hoek = React.useRef(0.6);
  const sleep = React.useRef<{ x: number; hoek: number } | null>(null);
  const markerSleutel = markers.map((m) => `${m.lat},${m.lng}`).join("|");

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = naarRgb(color);
    const mrgb = naarRgb(markerColor);
    const kanteling = 0.38;
    const punten: [number, number, number][] = [];
    const gulden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dots; i++) {
      const y = 1 - (i / (dots - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      punten.push([Math.cos(gulden * i) * r, y, Math.sin(gulden * i) * r]);
    }
    const marks = markerSleutel
      .split("|")
      .filter(Boolean)
      .map((s) => {
        const [lat, lng] = s.split(",").map(Number);
        const la = (lat * Math.PI) / 180;
        const lo = (lng * Math.PI) / 180;
        return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)] as [number, number, number];
      });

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
    const projecteer = ([x, y, z]: [number, number, number], a: number, R: number) => {
      const x1 = x * Math.cos(a) + z * Math.sin(a);
      const z1 = -x * Math.sin(a) + z * Math.cos(a);
      const y2 = y * Math.cos(kanteling) - z1 * Math.sin(kanteling);
      const z2 = y * Math.sin(kanteling) + z1 * Math.cos(kanteling);
      return [w / 2 + x1 * R, h / 2 - y2 * R, z2] as const;
    };
    const teken = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.44;
      const a = hoek.current;
      for (const p of punten) {
        const [px, py, pz] = projecteer(p, a, R);
        const voor = (pz + 1) / 2;
        ctx.fillStyle = `rgba(${rgb}, ${0.08 + voor * voor * 0.75})`;
        const s = 0.8 + voor * 1.1;
        ctx.fillRect(px - s / 2, py - s / 2, s, s);
      }
      marks.forEach((m, i) => {
        const [px, py, pz] = projecteer(m, a, R);
        if (pz < 0) return;
        const puls = ((t / 1600 + i * 0.27) % 1 + 1) % 1;
        ctx.strokeStyle = `rgba(${mrgb}, ${(1 - puls) * 0.8})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(px, py, 3 + puls * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(${mrgb}, 1)`;
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      });
    };
    const loop = (t: number) => {
      if (!sleep.current) hoek.current += 0.0025 * speed;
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
  }, [dots, color, markerColor, markerSleutel, speed]);

  return (
    <div
      className={cn("relative aspect-square cursor-grab touch-none select-none active:cursor-grabbing", className)}
      onPointerDown={(e) => {
        sleep.current = { x: e.clientX, hoek: hoek.current };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (sleep.current) hoek.current = sleep.current.hoek + (e.clientX - sleep.current.x) * 0.008;
      }}
      onPointerUp={() => {
        sleep.current = null;
      }}
      onPointerCancel={() => {
        sleep.current = null;
      }}
      {...props}
    >
      <div aria-hidden className="absolute inset-[12%] rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(circle, ${markerColor}55, transparent 70%)` }} />
      <canvas ref={canvas} role="img" aria-label="Wereldbol" className="relative size-full" />
    </div>
  );
}
