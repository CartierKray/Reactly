"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll Zoom
 *
 * Een beeld dat tijdens het scrollen groeit van een afgeronde kaart tot het
 * hele vlak, terwijl de hoeken rechttrekken. Voor een video, product of
 * sfeerbeeld dat je groot wilt brengen. Werkt in de pagina en in een
 * scrollvak, en staat stil bij "beweging verminderen".
 */

export interface ScrollZoomProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Beginschaal (0 tot 1). */
  from?: number;
  /** Beginronding in px. */
  radius?: number;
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

export function ScrollZoom({ children, from = 0.7, radius = 32, className, ...props }: ScrollZoomProps) {
  const sectie = React.useRef<HTMLDivElement>(null);
  const beeld = React.useRef<HTMLDivElement>(null);
  const [zicht, setZicht] = React.useState<number | null>(null);

  React.useEffect(() => {
    const s = sectie.current;
    const b = beeld.current;
    if (!s || !b) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ouder = scrollOuder(s);
    let hoogte = 0;
    let frame = 0;

    const teken = () => {
      frame = 0;
      const r = s.getBoundingClientRect();
      const top = ouder ? ouder.getBoundingClientRect().top + ouder.clientTop : 0;
      const deel = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, hoogte * 0.8)));
      const e = 1 - Math.pow(1 - deel, 3);
      b.style.transform = `scale(${from + (1 - from) * e})`;
      b.style.borderRadius = `${radius * (1 - e)}px`;
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(teken);
    };
    const meet = () => {
      hoogte = ouder ? ouder.clientHeight : window.innerHeight;
      setZicht(hoogte);
      plan();
    };

    meet();
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", meet);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", meet);
    };
  }, [from, radius]);

  return (
    <div ref={sectie} className={cn("relative", className)} style={zicht ? { height: zicht * 1.8 } : undefined} {...props}>
      <div className="sticky top-0 grid place-items-center overflow-hidden" style={zicht ? { height: zicht } : undefined}>
        <div ref={beeld} className="size-full overflow-hidden will-change-transform" style={{ transform: `scale(${from})`, borderRadius: radius }}>
          {children}
        </div>
      </div>
    </div>
  );
}
