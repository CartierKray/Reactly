import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hexagon Pattern
 *
 * Een honingraat van dunne lijnen met hier en daar een cel die zacht
 * oplicht, en een lichtbaan die er langzaam overheen trekt. Eén SVG-patroon,
 * puur CSS, ook als servercomponent.
 */

export interface HexagonPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Lengte van een zijde in px. */
  size?: number;
  color?: string;
}

const hash = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h).toString(36);
};

function willekeurig(zaad: number) {
  let s = zaad;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function HexagonPattern({ size = 18, color = "#6366f1", className, children, ...props }: HexagonPatternProps) {
  const id = `hex-${hash(`${size}${color}`)}`;
  const b = Math.sqrt(3) * size;
  const h = 3 * size;
  const r = (n: number) => Math.round(n * 100) / 100;
  const vorm = `M${r(b / 2)} 0L${r(b)} ${r(size / 2)}L${r(b)} ${r(size * 1.5)}L${r(b / 2)} ${r(size * 2)}L0 ${r(size * 1.5)}L0 ${r(size / 2)}ZM${r(b / 2)} ${r(size * 2)}L${r(b / 2)} ${r(h)}`;
  const kans = willekeurig(size * 97 + 13);
  const cellen = Array.from({ length: 22 }, () => {
    const kol = Math.floor(kans() * 40);
    const rij = Math.floor(kans() * 22);
    const cx = kol * b + (rij % 2 ? b / 2 : b);
    const cy = rij * size * 1.5 + size;
    const punten = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      return `${r(cx + size * Math.cos(a))},${r(cy + size * Math.sin(a))}`;
    }).join(" ");
    return { punten, vertraging: r(kans() * 6) };
  });

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <svg aria-hidden className="absolute inset-0 -z-10 size-full">
        <defs>
          <pattern id={id} width={r(b)} height={r(h)} patternUnits="userSpaceOnUse">
            <path d={vorm} fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} className="text-neutral-200 dark:text-white/[0.07]" />
        <g>
          {cellen.map((c, i) => (
            <polygon key={i} points={c.punten} fill={color} className="opacity-0 motion-safe:animate-hex-glow" style={{ animationDelay: `${c.vertraging}s` }} />
          ))}
        </g>
      </svg>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 motion-safe:animate-hex-sweep"
        style={{ background: `linear-gradient(105deg, transparent 40%, ${color}1f 50%, transparent 60%)`, backgroundSize: "250% 100%" }}
      />
      {children}
    </div>
  );
}
