import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Gradient Border Button
 *
 * Een donkere knop met een rand van kleurlicht die rondjes draait en bij
 * hover feller wordt. Puur CSS (een conic-gradient met een geanimeerde hoek).
 */

export interface GradientBorderButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  colors?: string[];
}

export function GradientBorderButton({ colors = ["#6366f1", "#ec4899", "#f59e0b", "#22d3ee"], className, children, ...props }: GradientBorderButtonProps) {
  const rand = `conic-gradient(from var(--gb-hoek), ${[...colors, colors[0]].join(", ")})`;
  return (
    <button type="button" className={cn("group/gb relative inline-flex h-12 items-center justify-center rounded-full p-[1.5px] text-sm font-medium text-white", className)} {...props}>
      <span aria-hidden className="absolute inset-0 rounded-full motion-safe:animate-gb-spin" style={{ background: rand }} />
      <span aria-hidden className="absolute inset-0 rounded-full opacity-0 blur-md transition-opacity duration-500 group-hover/gb:opacity-70 motion-safe:animate-gb-spin" style={{ background: rand }} />
      <span className="relative inline-flex h-full items-center gap-2 rounded-full bg-neutral-950 px-6 transition-colors duration-300 group-hover/gb:bg-neutral-900">{children}</span>
    </button>
  );
}
