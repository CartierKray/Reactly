import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Orbit
 *
 * Laat items in een baan rond een middelpunt draaien, netjes over de cirkel
 * verdeeld en altijd rechtop. Combineer een paar banen met elk een eigen
 * straal, tempo en richting. Puur CSS.
 */

export interface OrbitProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Straal van de baan in px. */
  radius?: number;
  /** Seconden voor één rondje. */
  duration?: number;
  /** Draai tegen de klok in. */
  reverse?: boolean;
  /** Toon de baan als dunne cirkel. */
  path?: boolean;
  /** Startpositie van het eerste item, in graden. */
  startAngle?: number;
}

export function Orbit({ radius = 140, duration = 24, reverse = false, path = true, startAngle = 0, className, children, ...props }: OrbitProps) {
  const items = React.Children.toArray(children);

  return (
    <div className={cn("pointer-events-none absolute inset-0 flex items-center justify-center", className)} {...props}>
      {path && (
        <div
          aria-hidden
          className="absolute rounded-full border border-black/[0.08] dark:border-white/[0.09]"
          style={{ width: radius * 2, height: radius * 2 }}
        />
      )}
      {items.map((item, i) => (
        <div
          key={i}
          className="pointer-events-auto absolute motion-safe:animate-orbit"
          style={{
            ["--orbit-angle" as string]: `${startAngle + (360 / items.length) * i}deg`,
            ["--orbit-radius" as string]: `${radius}px`,
            transform: "rotate(var(--orbit-angle)) translateY(calc(var(--orbit-radius) * -1)) rotate(calc(var(--orbit-angle) * -1))",
            animationDuration: `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
