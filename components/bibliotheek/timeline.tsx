"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Timeline
 *
 * Een verticale tijdlijn waarvan de lijn zich vult terwijl je scrolt; elk
 * punt licht op zodra je erlangs komt. Werkt in de pagina én in een eigen
 * scrollvak. Voor roadmaps, werkwijzen en "ons verhaal".
 */

export interface TimelineItem {
  date: string;
  title: string;
  text?: React.ReactNode;
}

export interface TimelineProps extends React.HTMLAttributes<HTMLDivElement> {
  items: TimelineItem[];
  /** Kleur van de lijn en de punten. */
  color?: string;
}

export function Timeline({ items, color = "#a855f7", className, ...props }: TimelineProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [voortgang, setVoortgang] = React.useState(0);
  const [actief, setActief] = React.useState(-1);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const meet = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const midden = window.innerHeight * 0.55;
      setVoortgang(Math.min(1, Math.max(0, (midden - r.top) / Math.max(1, r.height))));
      const punten = Array.from(el.querySelectorAll<HTMLElement>("[data-punt]"));
      setActief(punten.reduce((laatste, p, i) => (p.getBoundingClientRect().top < midden ? i : laatste), -1));
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(meet);
    };
    meet();
    // Scroll-events bubbelen niet; met capture vangen we de pagina én elk scrollvak.
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", plan);
    };
  }, []);

  return (
    <div ref={ref} className={cn("relative ml-3 border-l border-neutral-200 pl-8 dark:border-white/10", className)} {...props}>
      <span aria-hidden className="absolute -left-px top-0 w-0.5 rounded-full" style={{ height: `${voortgang * 100}%`, background: `linear-gradient(${color}, ${color}cc)`, boxShadow: `0 0 12px ${color}` }} />
      <ol className="space-y-10">
      {items.map((item, i) => {
        const aan = i <= actief;
        return (
          <li key={`${item.date}-${item.title}`} className="relative">
            <span
              data-punt
              aria-hidden
              className="absolute -left-[41px] top-1 grid size-[17px] place-items-center rounded-full border-2 bg-white transition-[border-color,box-shadow] duration-500 dark:bg-neutral-950"
              style={{ borderColor: aan ? color : "rgb(163 163 163 / 0.4)", boxShadow: aan ? `0 0 0 5px ${color}22` : undefined }}
            >
              <span className="size-1.5 rounded-full transition-transform duration-500" style={{ background: color, transform: aan ? "scale(1)" : "scale(0)" }} />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-500" style={{ color: aan ? color : undefined }}>
              <span className={aan ? "" : "text-neutral-400 dark:text-white/40"}>{item.date}</span>
            </p>
            <p className="mt-1.5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{item.title}</p>
            {item.text && <div className="mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{item.text}</div>}
          </li>
        );
      })}
      </ol>
    </div>
  );
}
