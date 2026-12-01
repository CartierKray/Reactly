"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Grid Spotlight
 *
 * Een rasterachtergrond met een lichtbundel die je muis volgt. Zonder muis
 * dwaalt het licht rustig over het vlak, zodat de achtergrond altijd leeft.
 * Eén requestAnimationFrame-lus, en alleen zolang het raster in beeld is.
 */

export interface GridSpotlightProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grootte van een rastervak in px. */
  cellSize?: number;
  /** Kleur van het licht als "r g b", bijvoorbeeld "56 189 248". */
  color?: string;
  /** Straal van de lichtbundel in px. */
  radius?: number;
  /** Laat het licht vanzelf bewegen als de muis er niet is. */
  drift?: boolean;
}

export function GridSpotlight({ cellSize = 44, color = "56 189 248", radius = 260, drift = true, className, style, children, ...props }: GridSpotlightProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { x: 0.5, y: 0.4, tx: 0.5, ty: 0.4, t: Math.random() * 10, muis: false, zichtbaar: false };
    let frame = 0;

    const zet = () => {
      el.style.setProperty("--grid-x", `${(s.x * 100).toFixed(2)}%`);
      el.style.setProperty("--grid-y", `${(s.y * 100).toFixed(2)}%`);
    };
    const tik = () => {
      if (!s.muis && drift && !rustig) {
        s.t += 0.005;
        s.tx = 0.5 + Math.sin(s.t * 1.7) * 0.34;
        s.ty = 0.5 + Math.sin(s.t * 1.1 + 1.3) * 0.3;
      }
      s.x += (s.tx - s.x) * 0.08;
      s.y += (s.ty - s.y) * 0.08;
      zet();
      frame = s.zichtbaar ? requestAnimationFrame(tik) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tik);
    };
    const beweeg = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      s.muis = true;
      s.tx = (e.clientX - r.left) / r.width;
      s.ty = (e.clientY - r.top) / r.height;
      start();
    };
    const weg = () => {
      s.muis = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      s.zichtbaar = entry.isIntersecting;
      if (s.zichtbaar) start();
    });
    io.observe(el);
    el.addEventListener("pointermove", beweeg);
    el.addEventListener("pointerleave", weg);
    zet();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", beweeg);
      el.removeEventListener("pointerleave", weg);
    };
  }, [drift]);

  const lijnen = (kleur: string) =>
    `linear-gradient(to right, ${kleur} 1px, transparent 1px), linear-gradient(to bottom, ${kleur} 1px, transparent 1px)`;
  const bundel = "radial-gradient(var(--grid-r) circle at var(--grid-x, 50%) var(--grid-y, 40%), #000, transparent 70%)";
  const raster = { backgroundSize: `${cellSize}px ${cellSize}px`, backgroundPosition: "center" };

  return (
    <div
      ref={ref}
      className={cn("relative isolate overflow-hidden [--grid-line:rgb(0_0_0/0.07)] dark:[--grid-line:rgb(255_255_255/0.07)]", className)}
      style={{ ["--grid-rgb" as string]: color, ["--grid-r" as string]: `${radius}px`, ...style }}
      {...props}
    >
      {/* Het raster zelf, heel zacht. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ ...raster, backgroundImage: lijnen("var(--grid-line)") }} />
      {/* Hetzelfde raster in kleur, alleen zichtbaar in de lichtbundel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ ...raster, backgroundImage: lijnen("rgb(var(--grid-rgb) / 0.75)"), maskImage: bundel, WebkitMaskImage: bundel }}
      />
      {/* Zachte gloed onder de bundel. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(calc(var(--grid-r) * 1.3) circle at var(--grid-x, 50%) var(--grid-y, 40%), rgb(var(--grid-rgb) / 0.16), transparent 70%)" }}
      />
      {children}
    </div>
  );
}
