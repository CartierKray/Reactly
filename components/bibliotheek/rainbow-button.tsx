import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Rainbow Button
 *
 * Een zwarte knop met een rand van regenboogkleuren die rustig rondloopt,
 * en dezelfde kleuren als zachte gloed eronder. Puur CSS, ook als
 * servercomponent.
 */

export interface RainbowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Kleuren van de regenboog; houd de eerste en laatste gelijk voor een naadloze lus. */
  colors?: string[];
}

const STANDAARD = ["#ff5c5c", "#ffb84d", "#facc15", "#4ade80", "#22d3ee", "#818cf8", "#e879f9", "#ff5c5c"];

export function RainbowButton({ colors = STANDAARD, className, children, ...props }: RainbowButtonProps) {
  const regenboog = `linear-gradient(90deg, ${colors.join(", ")})`;
  return (
    <span className="relative isolate inline-flex">
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-[12%] -bottom-1.5 -z-10 h-3/5 rounded-full opacity-80 blur-xl [background-size:200%_100%] motion-safe:animate-rainbow"
        style={{ backgroundImage: regenboog }}
      />
      <button
        className={cn(
          "relative inline-flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-transparent px-6 text-sm font-semibold text-white transition-transform duration-200 [background-clip:padding-box,border-box] [background-origin:border-box] [background-size:100%_100%,200%_100%] hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neutral-900/20 active:scale-[0.98] motion-safe:animate-rainbow dark:focus-visible:ring-white/25",
          className,
        )}
        style={{ backgroundImage: `linear-gradient(#0b0b0f, #0b0b0f), ${regenboog}` }}
        {...props}
      >
        {children}
      </button>
    </span>
  );
}
