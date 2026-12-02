"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Text Path Scroll
 *
 * Tekst die over een golvende lijn glijdt terwijl je scrolt: omlaag schuift
 * hij naar links, omhoog terug. Eén SVG-tekstpad, werkt in de pagina en in
 * een eigen scrollvak, en staat stil bij "beweging verminderen".
 */

export interface TextPathScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  /** Hoe ver de tekst schuift (0 tot 1). */
  distance?: number;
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

export function TextPathScroll({ text, distance = 0.5, className, ...props }: TextPathScrollProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const pad = React.useRef<SVGTextPathElement>(null);
  const id = `pad-${React.useId().replace(/:/g, "")}`;

  React.useEffect(() => {
    const el = ref.current;
    const tp = pad.current;
    if (!el || !tp || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ouder = scrollOuder(el);
    let frame = 0;
    const teken = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const top = ouder ? ouder.getBoundingClientRect().top : 0;
      const hoogte = ouder ? ouder.clientHeight : window.innerHeight;
      const deel = Math.min(1, Math.max(0, (top + hoogte - r.top) / (hoogte + r.height)));
      tp.setAttribute("startOffset", `${(0.1 - deel * distance) * 100}%`);
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(teken);
    };
    teken();
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", plan);
    };
  }, [distance]);

  const herhaald = `${text} · `.repeat(4);
  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      <svg viewBox="0 0 1000 220" className="w-full overflow-visible" role="img" aria-label={text}>
        <defs>
          <path id={id} d="M-50 150 C 150 40, 350 40, 500 120 S 850 210, 1050 80" />
        </defs>
        <use href={`#${id}`} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="1.5" />
        <text className="fill-current text-[46px] font-semibold tracking-tight">
          <textPath ref={pad} href={`#${id}`} startOffset="10%">
            {herhaald}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
