"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Carousel
 *
 * Een slider op basis van native scroll-snap: veegt soepel op telefoons,
 * met pijlen, bolletjes die meelopen en desgewenst automatisch doorschuiven
 * dat pauzeert zodra je erop wijst. Dia's naast de actieve vervagen iets.
 */

export interface CarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Automatisch doorschuiven, in ms (0 = uit). */
  autoplay?: number;
  /** Breedte van een dia, bijvoorbeeld "85%" of "20rem". */
  slideWidth?: string;
}

function Pijl({ volgende, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { volgende?: boolean }) {
  return (
    <button
      type="button"
      aria-label={volgende ? "Volgende dia" : "Vorige dia"}
      className="grid size-9 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition hover:bg-neutral-50 active:scale-95 dark:border-white/10 dark:bg-neutral-900 dark:text-white/80 dark:hover:bg-neutral-800"
      {...props}
    >
      <svg viewBox="0 0 16 16" className={cn("size-4", volgende && "rotate-180")} aria-hidden>
        <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export function Carousel({ children, autoplay = 0, slideWidth = "85%", className, ...props }: CarouselProps) {
  const baan = React.useRef<HTMLDivElement>(null);
  const dias = React.Children.toArray(children);
  const [actief, setActief] = React.useState(0);
  const [pauze, setPauze] = React.useState(false);

  React.useEffect(() => {
    const el = baan.current;
    if (!el) return;
    let frame = 0;
    const meet = () => {
      frame = 0;
      const midden = el.scrollLeft + el.clientWidth / 2;
      let beste = 0;
      let afstand = Infinity;
      Array.from(el.children).forEach((k, i) => {
        const d = Math.abs((k as HTMLElement).offsetLeft + (k as HTMLElement).offsetWidth / 2 - midden);
        if (d < afstand) {
          afstand = d;
          beste = i;
        }
      });
      setActief(beste);
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(meet);
    };
    el.addEventListener("scroll", plan, { passive: true });
    return () => {
      el.removeEventListener("scroll", plan);
      cancelAnimationFrame(frame);
    };
  }, []);

  const naar = React.useCallback((i: number) => {
    const el = baan.current;
    if (!el || !el.children.length) return;
    const n = el.children.length;
    const k = el.children[((i % n) + n) % n] as HTMLElement;
    el.scrollTo({ left: k.offsetLeft - (el.clientWidth - k.offsetWidth) / 2, behavior: "smooth" });
  }, []);

  React.useEffect(() => {
    if (!autoplay || pauze || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => naar(actief + 1), autoplay);
    return () => window.clearTimeout(t);
  }, [autoplay, pauze, actief, naar]);

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      className={cn("relative w-full", className)}
      onPointerEnter={() => setPauze(true)}
      onPointerLeave={() => setPauze(false)}
      onFocus={() => setPauze(true)}
      onBlur={() => setPauze(false)}
      {...props}
    >
      <div ref={baan} className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ paddingInline: `calc((100% - ${slideWidth}) / 2)` }}>
        {dias.map((d, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="dia"
            aria-label={`${i + 1} van ${dias.length}`}
            className={cn("shrink-0 snap-center transition-[opacity,scale] duration-500", i === actief ? "opacity-100" : "scale-[0.96] opacity-50")}
            style={{ width: slideWidth }}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-4">
        <Pijl onClick={() => naar(actief - 1)} />
        <div className="flex gap-1.5">
          {dias.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ga naar dia ${i + 1}`}
              aria-current={i === actief}
              onClick={() => naar(i)}
              className={cn("h-1.5 rounded-full transition-all duration-300", i === actief ? "w-6 bg-neutral-900 dark:bg-white" : "w-1.5 bg-neutral-300 hover:bg-neutral-400 dark:bg-white/25")}
            />
          ))}
        </div>
        <Pijl volgende onClick={() => naar(actief + 1)} />
      </div>
    </div>
  );
}
