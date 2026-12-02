"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Tracing Beam
 *
 * Een lijn naast je artikel die zich vult terwijl je leest, met een
 * gloeiende kop die meeloopt. Laat zien hoe ver je bent in een verhaal,
 * changelog of stappenplan. Werkt in de pagina en in een scrollvak.
 */

export interface TracingBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Begin- en eindkleur van de straal. */
  colors?: [string, string];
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

export function TracingBeam({ colors = ["#6366f1", "#38bdf8"], className, children, ...props }: TracingBeamProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [deel, setDeel] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDeel(1);
      return;
    }
    const ouder = scrollOuder(el);
    let frame = 0;
    const meet = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const top = ouder ? ouder.getBoundingClientRect().top : 0;
      const hoogte = ouder ? ouder.clientHeight : window.innerHeight;
      setDeel(Math.min(1, Math.max(0, (top + hoogte * 0.55 - r.top) / Math.max(1, r.height))));
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(meet);
    };
    meet();
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", plan);
    };
  }, []);

  const [van, naar] = colors;
  return (
    <div ref={ref} className={cn("relative pl-10", className)} {...props}>
      <div aria-hidden className="absolute bottom-0 left-3 top-3 w-px bg-neutral-200 dark:bg-white/10">
        <div className="absolute inset-x-0 top-0" style={{ height: `${deel * 100}%`, background: `linear-gradient(to bottom, transparent, ${van} 20%, ${naar})` }}>
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full" style={{ background: naar, boxShadow: `0 0 12px 3px ${naar}aa` }} />
        </div>
      </div>
      <span aria-hidden className="absolute left-3 top-3 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-neutral-200 bg-white shadow-sm dark:border-white/15 dark:bg-neutral-900">
        <span className="size-2 rounded-full transition-colors duration-300" style={{ background: deel > 0.01 ? van : "rgb(163 163 163 / 0.6)" }} />
      </span>
      {children}
    </div>
  );
}
