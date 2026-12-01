"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll Progress
 *
 * Een dunne balk die meeloopt met hoe ver je gelezen hebt, met een gloed aan
 * de kop. Volgt de pagina of een eigen scrollvak (target). Zet hem bovenaan
 * je artikel of blog.
 */

export interface ScrollProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Een eigen scrollvak; zonder target volgt hij de pagina. */
  target?: React.RefObject<HTMLElement | null>;
  /** Kleuren van de balk (verloop). */
  colors?: string[];
  /** Dikte in px. */
  height?: number;
}

export function ScrollProgress({ target, colors = ["#38bdf8", "#818cf8", "#e879f9"], height = 3, className, style, ...props }: ScrollProgressProps) {
  const balk = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = target?.current ?? null;
    const bron: HTMLElement | Window = el ?? window;
    let frame = 0;
    const meet = () => {
      frame = 0;
      const top = el ? el.scrollTop : window.scrollY;
      const max = el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const deel = max > 0 ? Math.min(1, Math.max(0, top / max)) : 0;
      if (balk.current) balk.current.style.transform = `scaleX(${deel})`;
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(meet);
    };
    meet();
    bron.addEventListener("scroll", plan, { passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      bron.removeEventListener("scroll", plan);
      window.removeEventListener("resize", plan);
    };
  }, [target]);

  return (
    <div
      role="presentation"
      className={cn("pointer-events-none fixed inset-x-0 top-0 z-50", className)}
      style={{ ...style, height }}
      {...props}
    >
      <div
        ref={balk}
        className="h-full origin-left rounded-r-full will-change-transform"
        style={{ transform: "scaleX(0)", background: `linear-gradient(90deg, ${colors.join(", ")})`, boxShadow: `0 0 12px ${colors[colors.length - 1]}` }}
      />
    </div>
  );
}
