import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Circular Text
 *
 * Tekst in een cirkel die langzaam ronddraait, met ruimte in het midden voor
 * een icoon of logo. Een SVG-tekstpad dat de letters precies over de omtrek
 * verdeelt. Puur CSS, ook als servercomponent.
 */

export interface CircularTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  /** Doorsnede in px. */
  size?: number;
  /** Seconden per rondje. */
  duration?: number;
  reverse?: boolean;
}

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36);
};

export function CircularText({ text, size = 160, duration = 18, reverse = false, className, children, style, ...props }: CircularTextProps) {
  const id = `cirkel-${hash(text)}`;
  const r = 42;
  return (
    <div className={cn("relative inline-grid place-items-center", className)} style={{ width: size, height: size, ...style }} {...props}>
      <svg
        viewBox="0 0 100 100"
        aria-hidden
        className="absolute inset-0 size-full overflow-visible motion-safe:animate-spin"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        <defs>
          <path id={id} d={`M50,50 m-${r},0 a${r},${r} 0 1,1 ${2 * r},0 a${r},${r} 0 1,1 -${2 * r},0`} />
        </defs>
        <text className="fill-current text-[8.5px] font-semibold uppercase tracking-[0.18em]">
          <textPath href={`#${id}`} textLength={2 * Math.PI * r - 3} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="sr-only">{text}</span>
      {children}
    </div>
  );
}
