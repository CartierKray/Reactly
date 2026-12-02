import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Process Section
 *
 * Een werkwijze in stappen: genummerde kaarten naast elkaar met een lijn
 * erdoorheen die zich vult van links naar rechts, en per stap een icoon,
 * titel, uitleg en doorlooptijd. Op telefoons staan de stappen onder
 * elkaar. Puur CSS.
 */

export interface ProcessStep {
  title: string;
  text: string;
  icon?: React.ReactNode;
  duration?: string;
}

export interface ProcessSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  steps: ProcessStep[];
  color?: string;
}

export function ProcessSection({ eyebrow = "Werkwijze", title = "Van eerste gesprek tot livegang", steps, color = "#6366f1", className, ...props }: ProcessSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
      </div>
      <ol className="relative mt-12 grid gap-5" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(12rem, 1fr))` }}>
        <li aria-hidden className="pointer-events-none absolute inset-x-[8%] top-7 hidden h-px bg-neutral-200 md:block dark:bg-white/10">
          <span className="absolute inset-y-0 left-0 w-full origin-left motion-safe:animate-process-line" style={{ background: `linear-gradient(90deg, ${color}, color-mix(in oklab, ${color}, white 40%))` }} />
        </li>
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span
              className="relative z-10 mx-auto grid size-14 place-items-center rounded-2xl border border-neutral-200 bg-white text-neutral-950 shadow-sm dark:border-white/10 dark:bg-neutral-900 dark:text-white [&_svg]:size-6"
              style={{ boxShadow: `0 10px 30px -14px ${color}` }}
            >
              {s.icon ?? <span className="text-lg font-semibold tabular-nums">{i + 1}</span>}
              <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: color }}>
                {i + 1}
              </span>
            </span>
            <div className="mt-5 rounded-3xl border border-neutral-200 bg-white p-5 text-center dark:border-white/10 dark:bg-neutral-950">
              <h3 className="font-semibold tracking-tight text-neutral-950 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{s.text}</p>
              {s.duration && <p className="mt-4 inline-block rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-600 dark:bg-white/[0.06] dark:text-white/60">{s.duration}</p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
