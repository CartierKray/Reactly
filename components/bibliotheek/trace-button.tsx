import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Trace Button
 *
 * Een rustige omlijnde knop waar bij hover een gekleurde lijn helemaal
 * omheen trekt, van linksboven tot rond. Twee SVG-rechthoeken, puur CSS.
 */

export interface TraceButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
}

export function TraceButton({ color = "#6366f1", className, children, ...props }: TraceButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex h-11 items-center justify-center rounded-xl px-6 text-sm font-semibold text-neutral-900 focus-visible:outline-none dark:text-white",
        className,
      )}
      {...props}
    >
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
        <rect x="0" y="0" width="100%" height="100%" rx="12" fill="none" strokeWidth="1" className="stroke-neutral-200 dark:stroke-white/15" />
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="12"
          fill="none"
          stroke={color}
          strokeWidth="1.6"
          pathLength={1}
          strokeDasharray="1"
          className="transition-[stroke-dashoffset] duration-700 ease-[cubic-bezier(0.6,0,0.2,1)] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
        />
      </svg>
      <span className="relative">{children}</span>
    </button>
  );
}
