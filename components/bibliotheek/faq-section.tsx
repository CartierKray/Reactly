import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * FAQ Section
 *
 * Een complete FAQ-sectie: links de kop, uitleg en een knop naar contact,
 * rechts de vragen die openklappen met een plusje dat een kruisje wordt.
 * Gebouwd op details en summary, dus zonder JavaScript en goed voor SEO.
 */

export interface FaqSectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  intro?: string;
  items: { question: string; answer: React.ReactNode }[];
  /** Knop of link onder de intro. */
  action?: React.ReactNode;
}

export function FaqSection({ title = "Veelgestelde vragen", intro, items, action, className, ...props }: FaqSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div className="md:sticky md:top-8 md:self-start">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-white/60">{intro}</p>}
          {action && <div className="mt-6">{action}</div>}
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/10 dark:border-white/10">
          {items.map((v, i) => (
            <details key={i} className="group py-1 [&_summary::-webkit-details-marker]:hidden" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-medium text-neutral-950 transition-colors hover:text-neutral-600 dark:text-white dark:hover:text-white/70">
                {v.question}
                <span className="relative grid size-7 shrink-0 place-items-center rounded-full border border-neutral-200 transition-colors group-open:bg-neutral-950 dark:border-white/15 dark:group-open:bg-white">
                  <span className="absolute h-[1.5px] w-3 rounded-full bg-neutral-950 transition-colors group-open:bg-white dark:bg-white dark:group-open:bg-neutral-950" />
                  <span className="absolute h-3 w-[1.5px] rounded-full bg-neutral-950 transition-transform duration-300 group-open:rotate-90 group-open:bg-white dark:bg-white dark:group-open:bg-neutral-950" />
                </span>
              </summary>
              <div className="pb-5 pr-12 text-sm leading-relaxed text-neutral-600 motion-safe:group-open:animate-faq-open dark:text-white/60">{v.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
