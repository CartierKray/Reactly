"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Spotlight Text
 *
 * Een grote, ingetogen kop waar een lichtbundel overheen glijdt: waar je muis
 * is, licht de tekst op in volle kleur. Zonder muis zwerft het licht vanzelf
 * rustig heen en weer.
 */

export interface SpotlightTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  text: string;
  /** Straal van de lichtbundel in px. */
  radius?: number;
  /** Klassen voor de opgelichte tekst, bijvoorbeeld een kleurverloop. */
  highlightClassName?: string;
}

export function SpotlightText({ text, radius = 160, highlightClassName, className, ...props }: SpotlightTextProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const muis = React.useRef(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--sx", "50%");
      el.style.setProperty("--sy", "50%");
      return;
    }
    let frame = 0;
    const zwerf = (t: number) => {
      if (!muis.current) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--sx", `${r.width * (0.5 + Math.sin(t / 1800) * 0.42)}px`);
        el.style.setProperty("--sy", `${r.height * (0.5 + Math.cos(t / 1300) * 0.2)}px`);
      }
      frame = requestAnimationFrame(zwerf);
    };
    frame = requestAnimationFrame(zwerf);
    return () => cancelAnimationFrame(frame);
  }, []);

  const volg = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${e.clientX - r.left}px`);
    el.style.setProperty("--sy", `${e.clientY - r.top}px`);
  };

  const masker = `radial-gradient(circle ${radius}px at var(--sx, 50%) var(--sy, 50%), black 20%, transparent 100%)`;

  return (
    <div
      ref={ref}
      onPointerEnter={() => {
        muis.current = true;
      }}
      onPointerMove={volg}
      onPointerLeave={() => {
        muis.current = false;
      }}
      className={cn("relative select-none", className)}
      {...props}
    >
      <p className="text-neutral-200 dark:text-white/10">{text}</p>
      <p
        aria-hidden
        className={cn("absolute inset-0 bg-gradient-to-r from-amber-300 via-orange-500 to-rose-500 bg-clip-text text-transparent", highlightClassName)}
        style={{ WebkitMaskImage: masker, maskImage: masker }}
      >
        {text}
      </p>
    </div>
  );
}
