"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Custom Cursor
 *
 * Vervangt binnen een vlak de muis door een stip en een ring die zacht
 * naijlt. Boven links en knoppen groeit de ring, en met data-cursor="Bekijk"
 * op een element staat er tekst in. Op touchschermen blijft alles gewoon.
 */

export interface CustomCursorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur van stip en ring (met mix-blend-mode difference). */
  color?: string;
}

export function CustomCursor({ color = "#ffffff", className, children, ...props }: CustomCursorProps) {
  const vak = React.useRef<HTMLDivElement>(null);
  const stip = React.useRef<HTMLDivElement>(null);
  const ring = React.useRef<HTMLDivElement>(null);
  const label = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const v = vak.current;
    const s = stip.current;
    const r = ring.current;
    const l = label.current;
    if (!v || !s || !r || !l || window.matchMedia("(pointer: coarse)").matches) return;
    const rust = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    v.dataset.actief = "ja";
    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let binnen = false;
    let frame = 0;

    const loop = () => {
      const k = rust ? 1 : 0.18;
      rx += (mx - rx) * k;
      ry += (my - ry) * k;
      s.style.transform = `translate(${mx}px, ${my}px)`;
      r.style.transform = `translate(${rx}px, ${ry}px)`;
      if (binnen || Math.abs(mx - rx) + Math.abs(my - ry) > 0.5) frame = requestAnimationFrame(loop);
    };
    const positie = (e: PointerEvent) => {
      const b = v.getBoundingClientRect();
      mx = e.clientX - b.left;
      my = e.clientY - b.top;
    };
    const binnenkomen = (e: PointerEvent) => {
      positie(e);
      rx = mx;
      ry = my;
      binnen = true;
      v.dataset.binnen = "ja";
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };
    const beweeg = (e: PointerEvent) => {
      positie(e);
      const doel = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      const tekst = doel?.dataset.cursor ?? "";
      v.dataset.zweef = doel ? "ja" : "";
      v.dataset.tekst = tekst ? "ja" : "";
      l.textContent = tekst;
    };
    const weg = () => {
      binnen = false;
      v.dataset.binnen = "";
    };

    v.addEventListener("pointerenter", binnenkomen);
    v.addEventListener("pointermove", beweeg);
    v.addEventListener("pointerleave", weg);
    return () => {
      cancelAnimationFrame(frame);
      v.removeEventListener("pointerenter", binnenkomen);
      v.removeEventListener("pointermove", beweeg);
      v.removeEventListener("pointerleave", weg);
      delete v.dataset.actief;
    };
  }, []);

  return (
    <div ref={vak} className={cn("group/cursor relative overflow-hidden data-[actief=ja]:cursor-none data-[actief=ja]:[&_*]:cursor-none", className)} {...props}>
      {children}
      <div aria-hidden ref={ring} className="pointer-events-none absolute left-0 top-0 z-50 opacity-0 mix-blend-difference transition-opacity duration-300 group-data-[binnen=ja]/cursor:opacity-100">
        <div
          className="grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[1.5px] transition-[width,height,background-color] duration-300 ease-out group-data-[zweef=ja]/cursor:size-14 group-data-[tekst=ja]/cursor:size-20"
          style={{ borderColor: color }}
        >
          <span ref={label} className="text-[10px] font-semibold uppercase tracking-wider" style={{ color }} />
        </div>
      </div>
      <div aria-hidden ref={stip} className="pointer-events-none absolute left-0 top-0 z-50 opacity-0 mix-blend-difference group-data-[binnen=ja]/cursor:opacity-100">
        <div className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 group-data-[zweef=ja]/cursor:scale-0" style={{ background: color }} />
      </div>
    </div>
  );
}
