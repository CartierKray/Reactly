"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Tilt Card
 *
 * Een kaart die in 3D meekantelt met de muis, met een glans die het licht
 * volgt. Met <TiltCardItem depth={…}> laat je onderdelen boven de kaart
 * zweven. Eén requestAnimationFrame-lus en geen re-render per beweging; op
 * touch en bij "beweging verminderen" blijft de kaart stil.
 */

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximale kanteling in graden, aan de rand van de kaart. */
  maxTilt?: number;
  /** Hoeveel de kaart groeit onder de muis (1 = niet). */
  scale?: number;
  /** Glans die het licht volgt. */
  glare?: boolean;
  /** Klassen voor de buitenste laag, die het perspectief geeft. */
  containerClassName?: string;
}

export function TiltCard({ maxTilt = 10, scale = 1.03, glare = true, className, containerClassName, children, ...props }: TiltCardProps) {
  const kaart = React.useRef<HTMLDivElement>(null);
  const glans = React.useRef<HTMLDivElement>(null);
  const s = React.useRef({ rx: 0, ry: 0, sc: 1, tx: 0, ty: 0, ts: 1, gx: 50, gy: 50, frame: 0 });

  const tik = React.useCallback(() => {
    const v = s.current;
    v.rx += (v.tx - v.rx) * 0.12;
    v.ry += (v.ty - v.ry) * 0.12;
    v.sc += (v.ts - v.sc) * 0.12;
    if (kaart.current) kaart.current.style.transform = `rotateX(${v.rx.toFixed(2)}deg) rotateY(${v.ry.toFixed(2)}deg) scale(${v.sc.toFixed(4)})`;
    if (glans.current) glans.current.style.background = `radial-gradient(circle at ${v.gx.toFixed(1)}% ${v.gy.toFixed(1)}%, rgb(255 255 255 / 0.22), transparent 55%)`;
    const bezig = Math.abs(v.tx - v.rx) + Math.abs(v.ty - v.ry) + Math.abs(v.ts - v.sc) > 0.002;
    v.frame = bezig ? requestAnimationFrame(tik) : 0;
  }, []);

  React.useEffect(() => {
    const v = s.current;
    return () => cancelAnimationFrame(v.frame);
  }, []);

  const start = () => {
    if (!s.current.frame) s.current.frame = requestAnimationFrame(tik);
  };

  const beweeg = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const v = s.current;
    v.tx = (0.5 - py) * 2 * maxTilt;
    v.ty = (px - 0.5) * 2 * maxTilt;
    v.ts = scale;
    v.gx = px * 100;
    v.gy = py * 100;
    start();
  };

  const los = () => {
    const v = s.current;
    v.tx = 0;
    v.ty = 0;
    v.ts = 1;
    start();
  };

  return (
    <div className={cn("[perspective:1000px]", containerClassName)} onPointerMove={beweeg} onPointerLeave={los} {...props}>
      <div ref={kaart} className={cn("group/tilt relative [transform-style:preserve-3d] will-change-transform", className)}>
        {children}
        {glare && (
          <div
            ref={glans}
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          />
        )}
      </div>
    </div>
  );
}

export interface TiltCardItemProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Hoe ver het onderdeel boven de kaart zweeft, in px. */
  depth?: number;
}

/** Een laag die boven de kaart zweeft. Zet hem direct in <TiltCard>. */
export function TiltCardItem({ depth = 30, className, style, ...props }: TiltCardItemProps) {
  return <div className={cn("[transform-style:preserve-3d]", className)} style={{ transform: `translateZ(${depth}px)`, ...style }} {...props} />;
}
