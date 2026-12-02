"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Horizontal Scroll
 *
 * Een sectie die blijft staan terwijl je omlaag scrolt en de inhoud
 * ondertussen zijwaarts laat schuiven, zoals op portfolio's. Werkt in de
 * pagina en in een eigen scrollvak; bij "beweging verminderen" wordt het
 * een gewone horizontale rij om doorheen te vegen.
 */

export interface HorizontalScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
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

export function HorizontalScroll({ children, className, ...props }: HorizontalScrollProps) {
  const sectie = React.useRef<HTMLDivElement>(null);
  const venster = React.useRef<HTMLDivElement>(null);
  const baan = React.useRef<HTMLDivElement>(null);
  const [maten, setMaten] = React.useState<{ zicht: number; afstand: number } | null>(null);
  const [rust, setRust] = React.useState(false);

  React.useEffect(() => {
    const s = sectie.current;
    const v = venster.current;
    const b = baan.current;
    if (!s || !v || !b) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRust(true);
      return;
    }
    const ouder = scrollOuder(s);
    let afstand = 0;
    let frame = 0;

    const teken = () => {
      frame = 0;
      const r = s.getBoundingClientRect();
      const top = ouder ? ouder.getBoundingClientRect().top + ouder.clientTop : 0;
      const deel = Math.min(1, Math.max(0, (top - r.top) / Math.max(1, afstand)));
      b.style.transform = `translate3d(${-deel * afstand}px, 0, 0)`;
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(teken);
    };
    const meet = () => {
      const zicht = ouder ? ouder.clientHeight : window.innerHeight;
      afstand = Math.max(0, b.scrollWidth - v.clientWidth);
      setMaten((m) => (m && m.zicht === zicht && m.afstand === afstand ? m : { zicht, afstand }));
      plan();
    };

    meet();
    const ro = new ResizeObserver(meet);
    ro.observe(b);
    ro.observe(v);
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", meet);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", meet);
    };
  }, []);

  return (
    <div ref={sectie} className={cn("relative", className)} style={rust || !maten ? undefined : { height: maten.zicht + maten.afstand }} {...props}>
      <div ref={venster} className={cn("sticky top-0 flex items-center", rust ? "overflow-x-auto" : "overflow-hidden")} style={rust || !maten ? undefined : { height: maten.zicht }}>
        <div ref={baan} className="flex w-max gap-5 px-6 will-change-transform md:px-10">
          {children}
        </div>
      </div>
    </div>
  );
}
