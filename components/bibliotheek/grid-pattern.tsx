"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Grid Pattern
 *
 * Een fijn raster waarin steeds andere vakjes zacht oplichten en weer doven,
 * met een vervaging naar de randen. Licht, scherp en stil bij "beweging
 * verminderen".
 */

export interface GridPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maat van een vakje in px. */
  size?: number;
  /** Hoeveel vakjes tegelijk oplichten. */
  squares?: number;
  /** Kleur van de oplichtende vakjes. */
  color?: string;
}

type Vak = { x: number; y: number; id: number };

export function GridPattern({ size = 44, squares = 16, color = "#6366f1", className, children, ...props }: GridPatternProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [maat, setMaat] = React.useState({ kol: 0, rij: 0 });
  const [vakken, setVakken] = React.useState<Vak[]>([]);
  const teller = React.useRef(0);
  const id = `raster-${React.useId().replace(/:/g, "")}`;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setMaat({ kol: Math.ceil(e.contentRect.width / size), rij: Math.ceil(e.contentRect.height / size) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, [size]);

  React.useEffect(() => {
    if (!maat.kol || !maat.rij) return;
    const nieuw = (): Vak => ({ x: Math.floor(Math.random() * maat.kol), y: Math.floor(Math.random() * maat.rij), id: teller.current++ });
    setVakken(Array.from({ length: squares }, nieuw));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setVakken((v) => [...v.slice(Math.ceil(squares / 4)), ...Array.from({ length: Math.ceil(squares / 4) }, nieuw)]), 900);
    return () => window.clearInterval(t);
  }, [maat, squares]);

  return (
    <div ref={ref} className={cn("relative isolate overflow-hidden", className)} {...props}>
      <svg aria-hidden className="absolute inset-0 -z-10 size-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]">
        <defs>
          <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse">
            <path d={`M${size} 0H0V${size}`} fill="none" className="stroke-neutral-900/10 dark:stroke-white/10" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
        {vakken.map((v, i) => (
          <rect
            key={v.id}
            x={v.x * size + 1}
            y={v.y * size + 1}
            width={size - 1}
            height={size - 1}
            fill={color}
            fillOpacity={0.28}
            className="opacity-0 motion-safe:animate-grid-blink motion-reduce:opacity-100"
            style={{ animationDelay: `${(i % 4) * 0.25}s` }}
          />
        ))}
      </svg>
      {children}
    </div>
  );
}
