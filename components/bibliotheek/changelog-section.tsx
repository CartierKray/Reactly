import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Changelog Section
 *
 * Een changelog zoals bij goede software: per versie de datum links (op
 * grote schermen blijft die staan), rechts een titel, gekleurde labels
 * (nieuw, verbeterd, opgelost) en de wijzigingen. Puur CSS.
 */

export type Wijziging = { type: "new" | "improved" | "fixed"; text: string };

export interface Release {
  version: string;
  date: string;
  title: string;
  summary?: string;
  changes: Wijziging[];
}

export interface ChangelogSectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  releases: Release[];
}

const LABEL = {
  new: { tekst: "Nieuw", kleur: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" },
  improved: { tekst: "Verbeterd", kleur: "bg-sky-500/10 text-sky-700 dark:text-sky-300" },
  fixed: { tekst: "Opgelost", kleur: "bg-amber-500/10 text-amber-700 dark:text-amber-300" },
};

export function ChangelogSection({ title = "Wat is er nieuw", releases, className, ...props }: ChangelogSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
      <ol className="mt-10">
        {releases.map((r, i) => (
          <li key={r.version} className="grid gap-4 md:grid-cols-[10rem_1fr] md:gap-10">
            <div className="md:sticky md:top-6 md:self-start md:pt-1">
              <span className="inline-flex rounded-full border border-neutral-200 px-2.5 py-0.5 font-mono text-xs font-medium text-neutral-700 dark:border-white/15 dark:text-white/75">v{r.version}</span>
              <p className="mt-2 text-sm text-neutral-500 dark:text-white/45">{r.date}</p>
            </div>
            <div className={cn("relative border-l border-neutral-200 pl-6 dark:border-white/10", i < releases.length - 1 ? "pb-12" : "pb-2")}>
              <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-neutral-950 ring-4 ring-white dark:bg-white dark:ring-neutral-950" />
              <h3 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">{r.title}</h3>
              {r.summary && <p className="mt-2 leading-relaxed text-neutral-600 dark:text-white/60">{r.summary}</p>}
              <ul className="mt-4 space-y-2.5">
                {r.changes.map((c, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-neutral-700 dark:text-white/75">
                    <span className={cn("mt-px shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-semibold", LABEL[c.type].kleur)}>{LABEL[c.type].tekst}</span>
                    <span className="leading-relaxed">{c.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
