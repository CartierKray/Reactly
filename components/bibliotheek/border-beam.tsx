import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Border Beam
 *
 * Een lichtstraal die rond de rand van een element loopt, met een zachte
 * gloed. Zet hem als laatste kind in een element met `relative`: hij neemt
 * de afronding van de ouder vanzelf over. Puur CSS: een draaiende
 * conic-gradient, gemaskeerd tot alleen de rand overblijft.
 */

export interface BorderBeamProps {
  /** Seconden per rondje. */
  duration?: number;
  /** Lengte van de straal in graden (van de 360). */
  size?: number;
  /** Kleur aan het begin van de straal. */
  colorFrom?: string;
  /** Kleur van de kop van de straal. */
  colorTo?: string;
  /** Dikte van de rand in px. */
  borderWidth?: number;
  /** Vertraging in seconden; negatief om halverwege te beginnen. */
  delay?: number;
  /** Laat de straal de andere kant op lopen. */
  reverse?: boolean;
  /** Zachte gloed rond de straal. */
  glow?: boolean;
  className?: string;
}

export function BorderBeam({
  duration = 6,
  size = 70,
  colorFrom = "#ec4899",
  colorTo = "#a855f7",
  borderWidth = 1.5,
  delay = 0,
  reverse = false,
  glow = true,
  className,
}: BorderBeamProps) {
  const straal = (dikte: number) =>
    ({
      padding: dikte,
      background: `conic-gradient(from var(--beam-angle), transparent 0deg, transparent ${360 - size}deg, ${colorFrom} ${360 - size * 0.55}deg, ${colorTo} 358deg, transparent 360deg)`,
      mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
      WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
      WebkitMaskComposite: "xor",
      animationDuration: `${duration}s`,
      animationDelay: `${delay}s`,
      animationDirection: reverse ? "reverse" : "normal",
    }) as React.CSSProperties;

  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 rounded-[inherit]", className)}>
      {glow && (
        <div className="absolute inset-0 rounded-[inherit] opacity-80 blur-md">
          <div className="absolute inset-0 rounded-[inherit] motion-safe:animate-border-beam" style={straal(borderWidth * 3)} />
        </div>
      )}
      <div className="absolute inset-0 rounded-[inherit] motion-safe:animate-border-beam" style={straal(borderWidth)} />
    </div>
  );
}
