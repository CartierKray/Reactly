"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Animated Beam
 *
 * Een lichtstraal die over een gebogen lijn tussen twee elementen reist,
 * ideaal om koppelingen en datastromen te laten zien. Geef de container en
 * de twee elementen als ref mee; de lijn meet zichzelf opnieuw bij elke
 * maatverandering. BeamNode is een kant-en-klaar rondje voor een icoon.
 */

export interface AnimatedBeamProps {
  containerRef: React.RefObject<HTMLElement>;
  fromRef: React.RefObject<HTMLElement>;
  toRef: React.RefObject<HTMLElement>;
  /** Hoe ver de lijn omhoog (positief) of omlaag buigt, in px. */
  curvature?: number;
  reverse?: boolean;
  /** Seconden per reis. */
  duration?: number;
  delay?: number;
  gradientStart?: string;
  gradientStop?: string;
  className?: string;
}

export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 3.2,
  delay = 0,
  gradientStart = "#f59e0b",
  gradientStop = "#8b5cf6",
  className,
}: AnimatedBeamProps) {
  const id = `straal-${React.useId().replace(/:/g, "")}`;
  const [pad, setPad] = React.useState({ d: "", w: 0, h: 0, x1: 0, y1: 0, x2: 0, y2: 0 });

  React.useEffect(() => {
    const c = containerRef.current;
    const a = fromRef.current;
    const b = toRef.current;
    if (!c || !a || !b) return;
    const meet = () => {
      const rc = c.getBoundingClientRect();
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      const x1 = ra.left - rc.left + ra.width / 2;
      const y1 = ra.top - rc.top + ra.height / 2;
      const x2 = rb.left - rc.left + rb.width / 2;
      const y2 = rb.top - rc.top + rb.height / 2;
      setPad({ d: `M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - curvature} ${x2},${y2}`, w: rc.width, h: rc.height, x1, y1, x2, y2 });
    };
    meet();
    const ro = new ResizeObserver(meet);
    ro.observe(c);
    ro.observe(a);
    ro.observe(b);
    return () => ro.disconnect();
  }, [containerRef, fromRef, toRef, curvature]);

  if (!pad.d) return null;
  return (
    <svg aria-hidden fill="none" width={pad.w} height={pad.h} viewBox={`0 0 ${pad.w} ${pad.h}`} className={cn("pointer-events-none absolute left-0 top-0", className)}>
      <path d={pad.d} strokeWidth="2" strokeLinecap="round" className="stroke-neutral-300 dark:stroke-white/15" />
      <path
        d={pad.d}
        stroke={`url(#${id})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="0.22 1"
        className="motion-safe:animate-beam-travel motion-reduce:[stroke-dasharray:none]"
        style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s`, animationDirection: reverse ? "reverse" : "normal" }}
      />
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={pad.x1} y1={pad.y1} x2={pad.x2} y2={pad.y2}>
          <stop stopColor={gradientStart} />
          <stop offset="1" stopColor={gradientStop} />
        </linearGradient>
      </defs>
    </svg>
  );
}

export const BeamNode = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "relative z-10 grid size-12 place-items-center rounded-full border border-neutral-200 bg-white p-3 text-neutral-800 shadow-[0_0_24px_-12px_rgba(0,0,0,0.6)] dark:border-white/10 dark:bg-neutral-900 dark:text-white/85 [&_svg]:size-5",
      className,
    )}
    {...props}
  />
));
BeamNode.displayName = "BeamNode";
