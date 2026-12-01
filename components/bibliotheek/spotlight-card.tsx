"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Spotlight Card
 *
 * Een kaart die oplicht waar je muis is: een zachte lichtvlek op het
 * oppervlak en een rand die op dezelfde plek meekleurt. Werkt met elke
 * inhoud; op touch blijft de kaart gewoon rustig.
 */

export interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur van het licht als "r g b", bijvoorbeeld "99 102 241". */
  color?: string;
  /** Straal van de lichtvlek in px. */
  radius?: number;
}

/** Maskeert een vlak tot alleen de rand (de padding) overblijft. */
const RAND = {
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
} as React.CSSProperties;

export const SpotlightCard = React.forwardRef<HTMLDivElement, SpotlightCardProps>(function SpotlightCard(
  { color = "99 102 241", radius = 340, className, style, children, onPointerMove, ...props },
  ref,
) {
  const eigen = React.useRef<HTMLDivElement | null>(null);

  const koppel = (node: HTMLDivElement | null) => {
    eigen.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  const volg = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = eigen.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={koppel}
      onPointerMove={volg}
      className={cn(
        "group/spotlight relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950",
        className,
      )}
      style={{ ["--spot-rgb" as string]: color, ["--spot-r" as string]: `${radius}px`, ...style }}
      {...props}
    >
      {/* Licht op het oppervlak */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 group-hover/spotlight:opacity-100"
        style={{ background: "radial-gradient(var(--spot-r) circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--spot-rgb) / 0.14), transparent 65%)" }}
      />
      {/* Licht op de rand */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-opacity duration-500 group-hover/spotlight:opacity-100"
        style={{
          ...RAND,
          background: "radial-gradient(calc(var(--spot-r) * 0.75) circle at var(--spot-x, 50%) var(--spot-y, 50%), rgb(var(--spot-rgb) / 0.95), transparent 60%)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
});
