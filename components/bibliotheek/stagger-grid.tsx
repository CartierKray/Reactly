"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Stagger Grid
 *
 * Een raster waarvan de kaarten één voor één invliegen zodra het in beeld
 * komt: zacht omhoog, uit de blur, na elkaar. Zet er gewoon je eigen kaarten
 * in. Bij "beweging verminderen" staan ze er meteen.
 */

export interface StaggerGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tijd tussen twee kaarten in ms. */
  stagger?: number;
}

export function StaggerGrid({ stagger = 90, className, children, ...props }: StaggerGridProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [aan, setAan] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAan(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAan(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("grid gap-4", className)} {...props}>
      {React.Children.map(children, (kind, i) => (
        <div
          className={cn("transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(.2,.75,.2,1)]", aan ? "translate-y-0 opacity-100 blur-0" : "translate-y-6 opacity-0 blur-[6px]")}
          style={{ transitionDelay: aan ? `${i * stagger}ms` : "0ms" }}
        >
          {kind}
        </div>
      ))}
    </div>
  );
}
