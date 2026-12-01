import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glow Button
 *
 * Een knop met een neongloed eronder die bij hover opbloeit en een fijne
 * lichtrand bovenaan. Valt op in donkere interfaces. Puur CSS.
 */

export interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
}

export function GlowButton({ color = "#8b5cf6", className, children, style, ...props }: GlowButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "group/glow relative inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0",
        className,
      )}
      style={{ ...style, background: color }}
      {...props}
    >
      <span aria-hidden className="absolute inset-x-4 -bottom-3 -z-10 h-8 rounded-full opacity-60 blur-xl transition-all duration-500 group-hover/glow:-bottom-4 group-hover/glow:opacity-100 group-hover/glow:blur-2xl" style={{ background: color }} />
      <span aria-hidden className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent" />
      {children}
    </button>
  );
}
