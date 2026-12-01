import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Spotlight Beam
 *
 * Een schuine lichtbundel die bij het laden van boven binnenzwaait en op je
 * kop blijft schijnen: theatraal, maar ingetogen. Puur SVG en CSS, het mooist
 * op een donkere achtergrond.
 */

export interface SpotlightBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur van het licht. */
  color?: string;
  /** Hoe fel (0-1). */
  intensity?: number;
}

export function SpotlightBeam({ color = "#ffffff", intensity = 0.2, className, children, ...props }: SpotlightBeamProps) {
  const id = `bundel-${React.useId().replace(/:/g, "")}`;
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <svg
        aria-hidden
        className="pointer-events-none absolute left-[28%] top-[18%] -z-10 h-[170%] w-[140%] opacity-0 motion-safe:animate-spot-in motion-reduce:opacity-100"
        style={{ transform: "translate(-50%, -40%)" }}
        viewBox="0 0 3787 2842"
        fill="none"
      >
        <g filter={`url(#${id})`}>
          <ellipse cx="1924.71" cy="273.501" rx="1924.71" ry="273.501" transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)" fill={color} fillOpacity={intensity} />
        </g>
        <defs>
          <filter id={id} x="0.860352" y="0.838989" width="3785.16" height="2840.26" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="151" result="effect1_foregroundBlur" />
          </filter>
        </defs>
      </svg>
      {children}
    </div>
  );
}
