import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Wave Text
 *
 * Letters die om de beurt even omhoog deinen, als een golf door het woord.
 * Speels voor een knop, label of laadscherm. Puur CSS; schermlezers horen
 * gewoon het woord.
 */

export interface WaveTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  /** Tijd tussen twee letters in ms. */
  stagger?: number;
}

export function WaveText({ text, stagger = 70, className, ...props }: WaveTextProps) {
  return (
    <span aria-label={text} className={cn("inline-flex", className)} {...props}>
      {Array.from(text).map((l, i) => (
        <span key={i} aria-hidden className="inline-block motion-safe:animate-wave-letter" style={{ animationDelay: `${i * stagger}ms` }}>
          {l === " " ? " " : l}
        </span>
      ))}
    </span>
  );
}
