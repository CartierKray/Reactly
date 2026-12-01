"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glass Card
 *
 * Een kaart van mat glas met een lichtreflectie die je muis volgt en een
 * dunne lichtrand. Het mooist boven een kleurrijke achtergrond of foto.
 */

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sterkte van de vervaging in px. */
  blur?: number;
}

export function GlassCard({ blur = 18, className, children, style, ...props }: GlassCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--gx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--gy", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
      className={cn(
        "group/glass relative overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-7 text-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.35)]",
        className,
      )}
      style={{ ...style, backdropFilter: `blur(${blur}px) saturate(160%)`, WebkitBackdropFilter: `blur(${blur}px) saturate(160%)` }}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500 group-hover/glass:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--gx, 30%) var(--gy, 0%), rgba(255,255,255,0.28), transparent 45%)" }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
