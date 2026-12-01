"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Magnetic Button
 *
 * Een knop die naar je muis toe trekt zodra je in de buurt komt. Het label
 * beweegt net iets minder mee (diepte) en een lichtvlek volgt de cursor.
 * Veert soepel terug; op touch en bij "beweging verminderen" staat hij stil.
 */

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Hoe sterk de knop naar de muis trekt, van 0 tot 1. */
  strength?: number;
  /** Afstand in px rond de knop waarbinnen hij reageert. */
  radius?: number;
}

export const MagneticButton = React.forwardRef<HTMLButtonElement, MagneticButtonProps>(function MagneticButton(
  { strength = 0.35, radius = 90, className, children, ...props },
  ref,
) {
  const anker = React.useRef<HTMLSpanElement>(null);
  const knop = React.useRef<HTMLButtonElement | null>(null);
  const label = React.useRef<HTMLSpanElement>(null);

  React.useImperativeHandle(ref, () => knop.current as HTMLButtonElement);

  React.useEffect(() => {
    const plek = anker.current;
    const el = knop.current;
    if (!plek || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = { x: 0, y: 0, tx: 0, ty: 0, frame: 0 };

    const tik = () => {
      s.x += (s.tx - s.x) * 0.16;
      s.y += (s.ty - s.y) * 0.16;
      el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      if (label.current) label.current.style.transform = `translate3d(${(s.x * 0.45).toFixed(2)}px, ${(s.y * 0.45).toFixed(2)}px, 0)`;
      s.frame = Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.05 ? requestAnimationFrame(tik) : 0;
    };

    const beweeg = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      // Meet de vaste plek (het anker), niet de knop zelf: die beweegt.
      const r = plek.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const dichtbij = Math.abs(dx) < r.width / 2 + radius && Math.abs(dy) < r.height / 2 + radius;
      s.tx = dichtbij ? dx * strength : 0;
      s.ty = dichtbij ? dy * strength : 0;
      el.style.setProperty("--magnet-x", `${e.clientX - r.left - s.x}px`);
      el.style.setProperty("--magnet-y", `${e.clientY - r.top - s.y}px`);
      if (!s.frame) s.frame = requestAnimationFrame(tik);
    };

    window.addEventListener("pointermove", beweeg, { passive: true });
    return () => {
      window.removeEventListener("pointermove", beweeg);
      cancelAnimationFrame(s.frame);
    };
  }, [strength, radius]);

  return (
    <span ref={anker} className="inline-block">
      <button
        ref={knop}
        className={cn(
          "group/magnet relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-neutral-950 px-7 text-sm font-medium text-white will-change-transform",
          "shadow-[0_14px_34px_-14px_rgb(0_0_0/0.65)] [--magnet-glow:255_255_255_/_0.28] dark:bg-white dark:text-neutral-950 dark:[--magnet-glow:0_0_0_/_0.1]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-950",
          className,
        )}
        {...props}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/magnet:opacity-100"
          style={{ background: "radial-gradient(110px circle at var(--magnet-x, 50%) var(--magnet-y, 50%), rgb(var(--magnet-glow)), transparent 70%)" }}
        />
        <span ref={label} className="relative inline-flex items-center gap-2">
          {children}
        </span>
      </button>
    </span>
  );
});
