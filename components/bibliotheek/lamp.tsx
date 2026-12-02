import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Lamp
 *
 * Een lamp boven je kop: een gloeiende lijn met een lichtbundel die zich
 * bij het laden openvouwt en naar beneden uitwaaiert over de tekst. Twee
 * conische verlopen en een gloed, puur CSS. Werkt het mooist op donker.
 */

export interface LampProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
}

export function Lamp({ color = "#22d3ee", className, children, ...props }: LampProps) {
  const vervaag = "linear-gradient(to bottom, black 20%, transparent)";
  return (
    <div className={cn("relative isolate flex w-full flex-col items-center overflow-hidden bg-neutral-950 px-6 pb-16 pt-44", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex h-72 justify-center">
        <div
          className="h-full w-[min(30rem,50%)] motion-safe:animate-lamp-open"
          style={{ background: `conic-gradient(from 180deg at 100% 0%, ${color} 0deg, transparent 70deg)`, maskImage: vervaag, WebkitMaskImage: vervaag }}
        />
        <div
          className="h-full w-[min(30rem,50%)] motion-safe:animate-lamp-open"
          style={{ background: `conic-gradient(from 110deg at 0% 0%, transparent 0deg, ${color} 70deg)`, maskImage: vervaag, WebkitMaskImage: vervaag }}
        />
      </div>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-10 h-40 w-[min(28rem,80%)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-3xl" style={{ background: color }} />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 -z-10 h-0.5 w-[min(30rem,90%)] -translate-x-1/2 motion-safe:animate-lamp-open" style={{ background: color, boxShadow: `0 0 18px 2px ${color}` }} />
      <div className="relative">{children}</div>
    </div>
  );
}
