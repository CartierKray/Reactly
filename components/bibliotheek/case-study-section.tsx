import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Case Study Section
 *
 * Eén klantverhaal groot gebracht: klant en branche, de uitdaging, wat er
 * is gedaan, drie resultaten in grote cijfers, een quote en het beeld van
 * het werk. Voor op een homepage of dienstpagina. Puur CSS.
 */

export interface CaseStudySectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "results"> {
  client: string;
  industry?: string;
  title: string;
  challenge: string;
  solution: string;
  results: { value: string; label: string }[];
  quote?: { text: string; name: string; role?: string };
  visual: React.ReactNode;
  href?: string;
  color?: string;
}

export function CaseStudySection({ client, industry, title, challenge, solution, results, quote, visual, href, color = "#6366f1", className, ...props }: CaseStudySectionProps) {
  return (
    <section className={cn("w-full overflow-hidden rounded-[2rem] border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-64 overflow-hidden lg:min-h-full">{visual}</div>
        <div className="p-8 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color }}>
            {client}
            {industry && <span className="text-neutral-400 dark:text-white/35"> · {industry}</span>}
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-neutral-950 dark:text-white">{title}</h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold text-neutral-950 dark:text-white">De uitdaging</dt>
              <dd className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{challenge}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-neutral-950 dark:text-white">Wat we deden</dt>
              <dd className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{solution}</dd>
            </div>
          </dl>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-neutral-200 py-6 dark:border-white/10">
            {results.map((r) => (
              <div key={r.label}>
                <dd className="text-3xl font-semibold tracking-tight" style={{ color }}>
                  {r.value}
                </dd>
                <dt className="mt-1 text-xs leading-snug text-neutral-500 dark:text-white/50">{r.label}</dt>
              </div>
            ))}
          </dl>
          {quote && (
            <figure className="mt-6">
              <blockquote className="leading-relaxed text-neutral-800 dark:text-white/80">“{quote.text}”</blockquote>
              <figcaption className="mt-2 text-sm text-neutral-500 dark:text-white/50">
                <span className="font-semibold text-neutral-950 dark:text-white">{quote.name}</span>
                {quote.role && `, ${quote.role}`}
              </figcaption>
            </figure>
          )}
          {href && (
            <a href={href} className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 dark:text-white">
              Lees het hele verhaal
              <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
