import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Aurora
 *
 * Een zacht noorderlicht dat langzaam achter je content beweegt: een paar
 * vervaagde kleurvlakken die elk op hun eigen tempo rond drijven. Puur CSS,
 * dus ook bruikbaar in een servercomponent.
 */

export interface AuroraProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleuren van het licht (elke CSS-kleur). */
  colors?: string[];
  /** Seconden per beweging. Hoger is rustiger. */
  speed?: number;
  /** Sterkte van het licht, van 0 tot 1. */
  intensity?: number;
  /** Laat het licht naar onderen toe weglopen. */
  fade?: boolean;
}

/** Startplekken van de kleurvlakken, verspreid over de bovenkant. */
const PLEKKEN = [
  { left: "-15%", top: "-35%" },
  { left: "30%", top: "-45%" },
  { left: "58%", top: "-25%" },
  { left: "8%", top: "5%" },
  { left: "45%", top: "0%" },
  { left: "70%", top: "10%" },
];

export function Aurora({
  colors = ["#6366f1", "#a855f7", "#22d3ee", "#ec4899"],
  speed = 20,
  intensity = 0.55,
  fade = true,
  className,
  children,
  ...props
}: AuroraProps) {
  const masker = fade ? "radial-gradient(130% 100% at 50% 0%, #000 35%, transparent 80%)" : undefined;

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ maskImage: masker, WebkitMaskImage: masker }}>
        {colors.map((kleur, i) => (
          <span
            key={i}
            className="absolute h-[75%] w-[65%] rounded-full blur-[80px] will-change-transform motion-safe:animate-aurora"
            style={{
              ...PLEKKEN[i % PLEKKEN.length],
              background: kleur,
              opacity: intensity,
              animationDuration: `${speed + i * 3.5}s`,
              animationDelay: `${i * -4}s`,
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
