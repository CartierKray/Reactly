"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Fit Text
 *
 * Tekst die precies de breedte van zijn vak vult, op elk scherm. Meet zich
 * opnieuw als het vak verandert of het lettertype laadt; met een minimum en
 * maximum lettergrootte.
 */

export interface FitTextProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleinste lettergrootte in px. */
  min?: number;
  /** Grootste lettergrootte in px. */
  max?: number;
}

export function FitText({ min = 12, max = 480, className, children, ...props }: FitTextProps) {
  const vak = React.useRef<HTMLDivElement>(null);
  const tekst = React.useRef<HTMLSpanElement>(null);
  const [grootte, setGrootte] = React.useState<number | null>(null);

  React.useEffect(() => {
    const v = vak.current;
    const t = tekst.current;
    if (!v || !t) return;
    const meet = () => {
      const oud = t.style.fontSize;
      t.style.fontSize = "100px";
      const breedte = t.offsetWidth;
      t.style.fontSize = oud;
      const beschikbaar = v.clientWidth;
      if (!breedte || !beschikbaar) return;
      setGrootte(Math.max(min, Math.min(max, Math.floor((100 * beschikbaar) / breedte))));
    };
    meet();
    const ro = new ResizeObserver(meet);
    ro.observe(v);
    document.fonts?.ready.then(meet).catch(() => {});
    return () => ro.disconnect();
  }, [children, min, max]);

  return (
    <div ref={vak} className={cn("w-full overflow-hidden", className)} {...props}>
      <span ref={tekst} className="inline-block whitespace-nowrap leading-[0.95]" style={{ fontSize: grootte ?? undefined, visibility: grootte === null ? "hidden" : undefined }}>
        {children}
      </span>
    </div>
  );
}
