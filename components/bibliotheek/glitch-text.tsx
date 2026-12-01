import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glitch Text
 *
 * Een kop die af en toe even hapert: twee kleurlagen schieten kort uit
 * elkaar en vallen weer samen. Voor tech, gaming en alles met een randje.
 * Puur CSS, stil bij "beweging verminderen".
 */

export interface GlitchTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  /** Kleuren van de twee lagen. */
  colors?: [string, string];
}

export function GlitchText({ text, colors = ["#22d3ee", "#f43f5e"], className, ...props }: GlitchTextProps) {
  return (
    <span className={cn("relative inline-block", className)} {...props}>
      <span>{text}</span>
      <span aria-hidden className="absolute inset-0 motion-safe:animate-glitch-a motion-reduce:hidden" style={{ color: colors[0], clipPath: "inset(0 0 100% 0)" }}>
        {text}
      </span>
      <span aria-hidden className="absolute inset-0 motion-safe:animate-glitch-b motion-reduce:hidden" style={{ color: colors[1], clipPath: "inset(0 0 100% 0)" }}>
        {text}
      </span>
    </span>
  );
}
