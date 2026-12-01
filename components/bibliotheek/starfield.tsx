"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Starfield
 *
 * Sterren die vanuit het midden op je af komen, alsof je door de ruimte
 * reist. Bij hover gaat het even op warpsnelheid. Eén canvas, scherp op elk
 * scherm, stopt buiten beeld en staat stil bij "beweging verminderen".
 */

export interface StarfieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal sterren. */
  count?: number;
  /** Basissnelheid (1 is rustig). */
  speed?: number;
  /** Kleur van de sterren. */
  color?: string;
  /** Versnel bij hover. */
  warpOnHover?: boolean;
}

type Ster = { x: number; y: number; z: number; pz: number };

export function Starfield({ count = 420, speed = 1, color = "#ffffff", warpOnHover = true, className, children, ...props }: StarfieldProps) {
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const warp = React.useRef(false);

  React.useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let tempo = speed;
    const nieuw = (z = Math.random()): Ster => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z, pz: z });
    const sterren: Ster[] = Array.from({ length: count }, () => nieuw());

    const maat = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = c.getBoundingClientRect();
      w = r.width;
      h = r.height;
      c.width = Math.max(1, Math.round(w * dpr));
      c.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const teken = (stap: boolean) => {
      tempo += ((warp.current ? speed * 6 : speed) - tempo) * 0.05;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      const cx = w / 2;
      const cy = h / 2;
      const schaal = Math.max(w, h) * 0.5;
      for (const s of sterren) {
        s.pz = s.z;
        if (stap) s.z -= 0.0025 * tempo;
        if (s.z <= 0.02) Object.assign(s, nieuw(1));
        const x = cx + (s.x / s.z) * schaal * 0.5;
        const y = cy + (s.y / s.z) * schaal * 0.5;
        const px = cx + (s.x / s.pz) * schaal * 0.5;
        const py = cy + (s.y / s.pz) * schaal * 0.5;
        const helder = Math.min(1, (1 - s.z) * 1.4);
        ctx.globalAlpha = helder;
        ctx.lineWidth = (1 - s.z) * 2.2;
        if (tempo > speed * 1.5) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.3, (1 - s.z) * 1.4), 0, Math.PI * 2);
          ctx.fill();
        }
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
  }, [count, speed, color]);

  return (
    <div
      className={cn("relative isolate overflow-hidden bg-neutral-950", className)}
      onPointerEnter={() => {
        if (warpOnHover) warp.current = true;
      }}
      onPointerLeave={() => {
        warp.current = false;
      }}
      {...props}
    >
      <canvas ref={canvas} aria-hidden className="absolute inset-0 -z-10 size-full" />
      {children}
    </div>
  );
}
