import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Phone Frame
 *
 * Een telefoon om je mobiele ontwerp in te tonen: dunne rand, zijknoppen,
 * een cameraeiland en een statusbalk met tijd en batterij. De inhoud
 * scrolt binnen het scherm. Puur CSS, schaalt met de breedte.
 */

export interface PhoneFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tijd in de statusbalk. */
  time?: string;
  /** Lichte of donkere statusbalk. */
  statusBar?: "light" | "dark";
}

export function PhoneFrame({ time = "10:24", statusBar = "dark", className, children, ...props }: PhoneFrameProps) {
  const kleur = statusBar === "dark" ? "text-neutral-950" : "text-white";
  return (
    <div className={cn("relative aspect-[9/19.5] w-64 rounded-[2.75rem] bg-neutral-900 p-2.5 shadow-2xl shadow-neutral-900/30 ring-1 ring-neutral-700", className)} {...props}>
      <span aria-hidden className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-neutral-700" />
      <span aria-hidden className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-neutral-700" />
      <span aria-hidden className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r bg-neutral-700" />
      <div className="relative size-full overflow-hidden rounded-[2.2rem] bg-white">
        <div aria-hidden className={cn("absolute inset-x-0 top-0 z-20 flex h-11 items-center justify-between px-7 text-[13px] font-semibold", kleur)}>
          <span>{time}</span>
          <span className="flex items-center gap-1">
            <svg viewBox="0 0 18 12" className="h-2.5 w-4" fill="currentColor">
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="5" y="5" width="3" height="7" rx="1" />
              <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
              <rect x="15" y="0" width="3" height="12" rx="1" />
            </svg>
            <svg viewBox="0 0 26 12" className="h-3 w-6" fill="none">
              <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="currentColor" opacity="0.45" />
              <rect x="2" y="2" width="16" height="8" rx="1.8" fill="currentColor" />
              <rect x="23.5" y="4" width="1.8" height="4" rx="0.9" fill="currentColor" opacity="0.45" />
            </svg>
          </span>
        </div>
        <span aria-hidden className="absolute left-1/2 top-2.5 z-30 h-6 w-[5.5rem] -translate-x-1/2 rounded-full bg-black" />
        <div className="size-full overflow-y-auto [scrollbar-width:none]">{children}</div>
        <span aria-hidden className={cn("absolute bottom-2 left-1/2 z-20 h-1 w-24 -translate-x-1/2 rounded-full", statusBar === "dark" ? "bg-neutral-950/80" : "bg-white/80")} />
      </div>
    </div>
  );
}
