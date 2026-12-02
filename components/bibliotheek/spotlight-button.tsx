"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Spotlight Button
 *
 * Een donkere knop waarin een zacht licht je cursor volgt, en de rand
 * oplicht waar je bent. Twee CSS-variabelen die bij elke beweging meeschuiven;
 * geen rerenders. Met het toetsenbord staat het licht in het midden.
 */

export interface SpotlightButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
}

export function SpotlightButton({ color = "#a5b4fc", className, children, style, ...props }: SpotlightButtonProps) {
  return (
    <button
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "group relative isolate inline-flex h-12 items-center justify-center overflow-hidden rounded-xl bg-neutral-950 px-7 text-sm font-semibold text-white ring-1 ring-white/10 transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-white/40",
        className,
      )}
      style={{ ["--sx" as string]: "50%", ["--sy" as string]: "50%", ...style }}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        style={{ background: `radial-gradient(120px circle at var(--sx) var(--sy), ${color}40, transparent 70%)` }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          padding: 1,
          background: `radial-gradient(80px circle at var(--sx) var(--sy), ${color}, transparent 70%)`,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />
      {children}
    </button>
  );
}
