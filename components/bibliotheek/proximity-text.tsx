"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Proximity Text
 *
 * Letters die reageren op je cursor: hoe dichterbij, hoe hoger ze komen en
 * hoe groter ze worden, in een vloeiende golf. De posities worden één keer
 * gemeten, dus het blijft licht, ook bij lange zinnen.
 */

export interface ProximityTextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  text: string;
  /** Bereik van de cursor in px. */
  radius?: number;
  /** Hoeveel een letter groeit (0 tot 1). */
  strength?: number;
  /** Kleur van letters dicht bij de cursor. */
  accent?: string;
}

export function ProximityText({ text, radius = 120, strength = 0.45, accent, className, ...props }: ProximityTextProps) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const letters = React.useRef<(HTMLSpanElement | null)[]>([]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let centra: { x: number; y: number }[] = [];
    let muis: { x: number; y: number } | null = null;
    let frame = 0;

    const meet = () => {
      const b = el.getBoundingClientRect();
      centra = letters.current.map((s) => {
        if (!s) return { x: -9999, y: -9999 };
        const r = s.getBoundingClientRect();
        return { x: r.left - b.left + r.width / 2, y: r.top - b.top + r.height / 2 };
      });
    };
    const teken = () => {
      frame = 0;
      letters.current.forEach((s, i) => {
        if (!s) return;
        const c = centra[i];
        const d = muis && c ? Math.hypot(muis.x - c.x, muis.y - c.y) : Infinity;
        const k = Math.max(0, 1 - d / radius);
        const e = k * k * (3 - 2 * k);
        s.style.transform = e ? `translateY(${-e * 10}px) scale(${1 + e * strength})` : "";
        s.style.color = accent && e > 0.15 ? accent : "";
      });
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(teken);
    };
    const beweeg = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      muis = { x: e.clientX - b.left, y: e.clientY - b.top };
      plan();
    };
    const weg = () => {
      muis = null;
      plan();
    };

    meet();
    const ro = new ResizeObserver(meet);
    ro.observe(el);
    document.fonts?.ready.then(meet).catch(() => {});
    el.addEventListener("pointermove", beweeg);
    el.addEventListener("pointerleave", weg);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      el.removeEventListener("pointermove", beweeg);
      el.removeEventListener("pointerleave", weg);
    };
  }, [radius, strength, accent, text]);

  let k = 0;
  return (
    <p ref={ref} className={cn("cursor-default select-none", className)} {...props}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((woord, w) => (
        <React.Fragment key={w}>
          {w > 0 && " "}
          <span aria-hidden className="inline-block whitespace-nowrap">
            {woord.split("").map((l) => {
              const i = k++;
              return (
                <span
                  key={i}
                  ref={(s) => {
                    letters.current[i] = s;
                  }}
                  className="inline-block origin-bottom transition-[transform,color] duration-200 ease-out will-change-transform"
                >
                  {l}
                </span>
              );
            })}
          </span>
        </React.Fragment>
      ))}
    </p>
  );
}
