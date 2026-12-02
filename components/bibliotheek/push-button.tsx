import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Push Button
 *
 * Een 3D-knop met een echte onderkant: hij komt iets omhoog als je erover
 * gaat en zakt in als je klikt, met een schaduw die meebeweegt. Eén kleur
 * meegeven is genoeg; de rand wordt er donkerder van gemengd.
 */

export interface PushButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
}

const VERING = "transition-transform duration-500 ease-[cubic-bezier(0.3,0.7,0.4,1)] group-hover:duration-200 group-active:duration-[40ms]";

export function PushButton({ color = "#4f46e5", className, children, ...props }: PushButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex cursor-pointer select-none rounded-xl border-0 bg-transparent p-0 outline-offset-4 focus-visible:outline-2 focus-visible:outline-neutral-900 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:outline-white",
        className,
      )}
      {...props}
    >
      <span aria-hidden className={cn("absolute inset-0 translate-y-0.5 rounded-xl bg-black/25 blur-[2px] group-hover:translate-y-1 group-active:translate-y-px", VERING)} />
      <span aria-hidden className="absolute inset-0 rounded-xl" style={{ background: `color-mix(in oklab, ${color}, black 42%)` }} />
      <span
        className={cn(
          "relative block -translate-y-1 rounded-xl px-7 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] group-hover:-translate-y-1.5 group-active:-translate-y-0.5",
          VERING,
        )}
        style={{ background: color }}
      >
        {children}
      </span>
    </button>
  );
}
