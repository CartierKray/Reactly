import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Cut Text
 *
 * Een kop die bij hover doormidden gaat: de bovenste helft schuift naar
 * links, de onderste naar rechts, en ertussen verschijnt een gekleurde snede.
 * Twee kopieën met clip-path, puur CSS; schermlezers lezen één keer.
 */

export interface CutTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  color?: string;
  /** Hoe ver de helften uit elkaar schuiven, in em. */
  shift?: number;
}

export function CutText({ text, color = "#f43f5e", shift = 0.12, className, style, ...props }: CutTextProps) {
  const helft = "transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.2,1)]";
  return (
    <span
      className={cn("group/cut relative inline-block cursor-default select-none font-bold leading-none tracking-tight", className)}
      style={{ ["--cut-shift" as string]: `${shift}em`, ...style }}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden className={cn("block [clip-path:inset(0_0_50%_0)] group-hover/cut:[transform:translateX(calc(var(--cut-shift)*-1))]", helft)}>
        {text}
      </span>
      <span aria-hidden className={cn("absolute inset-0 block [clip-path:inset(50%_0_0_0)] group-hover/cut:[transform:translateX(var(--cut-shift))]", helft)}>
        {text}
      </span>
      <span aria-hidden className="absolute inset-x-0 top-1/2 h-[0.06em] -translate-y-1/2 scale-x-0 transition-transform duration-500 group-hover/cut:scale-x-100" style={{ background: color }} />
    </span>
  );
}
