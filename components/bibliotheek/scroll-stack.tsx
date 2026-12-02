"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll Stack
 *
 * Kaarten die bij het scrollen op elkaar stapelen: elke kaart blijft
 * plakken en de volgende schuift eroverheen, terwijl de kaarten eronder iets
 * krimpen en donkerder worden. Werkt in de pagina en in een scrollvak; bij
 * "beweging verminderen" stapelen ze zonder krimpen.
 */

export interface ScrollStackProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Afstand van de bovenkant waar kaarten blijven plakken, in px. */
  top?: number;
  /** Verschuiving per kaart in de stapel, in px. */
  offset?: number;
}

function scrollOuder(el: HTMLElement) {
  let p = el.parentElement;
  while (p && p !== document.body) {
    const o = getComputedStyle(p).overflowY;
    if (o === "auto" || o === "scroll") return p;
    p = p.parentElement;
  }
  return null;
}

export function ScrollStack({ children, top = 24, offset = 14, className, ...props }: ScrollStackProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const kaarten = React.Children.toArray(children);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ouder = scrollOuder(el);
    const items = Array.from(el.children) as HTMLElement[];
    let frame = 0;
    const teken = () => {
      frame = 0;
      items.forEach((item, i) => {
        const volgende = items[i + 1];
        const binnen = item.firstElementChild as HTMLElement | null;
        if (!binnen) return;
        if (!volgende) {
          binnen.style.transform = "";
          binnen.style.filter = "";
          return;
        }
        const a = item.getBoundingClientRect();
        const b = volgende.getBoundingClientRect();
        const deel = Math.min(1, Math.max(0, 1 - (b.top - a.top) / Math.max(1, a.height)));
        binnen.style.transform = `scale(${1 - deel * 0.06})`;
        binnen.style.filter = `brightness(${1 - deel * 0.25})`;
      });
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(teken);
    };
    teken();
    (ouder ?? document).addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      (ouder ?? document).removeEventListener("scroll", plan);
      window.removeEventListener("resize", plan);
    };
  }, [kaarten.length]);

  return (
    <div ref={ref} className={cn("relative", className)} {...props}>
      {kaarten.map((kaart, i) => (
        <div key={i} className="sticky pb-6" style={{ top: top + i * offset }}>
          <div className="origin-top will-change-transform">{kaart}</div>
        </div>
      ))}
    </div>
  );
}
