import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Pulse Button
 *
 * Je belangrijkste knop, met twee ringen die rustig uitdijen en een zachte
 * gloed eronder: valt op zonder te knipperen. Kleur instelbaar. Puur CSS en
 * stil bij "beweging verminderen".
 */

export interface PulseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Kleur van de knop en de ringen. */
  color?: string;
}

export function PulseButton({ color = "#f97316", className, children, style, ...props }: PulseButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "relative inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]",
        className,
      )}
      style={{ ...style, background: color, boxShadow: `0 14px 34px -12px ${color}` }}
      {...props}
    >
      <span aria-hidden className="absolute inset-0 -z-10 rounded-full motion-safe:animate-pulse-ring" style={{ background: color }} />
      <span aria-hidden className="absolute inset-0 -z-10 rounded-full motion-safe:animate-pulse-ring" style={{ background: color, animationDelay: "1.2s" }} />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
