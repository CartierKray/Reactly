import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Stats Section
 *
 * Een band met kerncijfers: groot getal, label en een korte toelichting,
 * gescheiden door fijne lijnen. Zet er gerust een NumberTicker in voor
 * beweging. Ook als servercomponent.
 */

export interface StatItem {
  value: React.ReactNode;
  label: string;
  note?: string;
}

export interface StatsSectionProps extends React.HTMLAttributes<HTMLElement> {
  stats: StatItem[];
  color?: string;
}

export function StatsSection({ stats, color = "#6366f1", className, ...props }: StatsSectionProps) {
  return (
    <section className={cn("px-6 py-12", className)} {...props}>
      <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 lg:grid-cols-4 dark:border-white/10 dark:bg-white/10">
        {stats.map((s) => (
          <div key={s.label} className="relative bg-white px-6 py-8 dark:bg-neutral-950">
            <span aria-hidden className="absolute left-6 top-0 h-0.5 w-10 rounded-full" style={{ background: color }} />
            <dt className="sr-only">{s.label}</dt>
            <dd className="text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">{s.value}</dd>
            <dd className="mt-2 text-sm font-medium text-neutral-700 dark:text-white/80">{s.label}</dd>
            {s.note && <dd className="mt-1 text-xs text-neutral-500 dark:text-white/45">{s.note}</dd>}
          </div>
        ))}
      </dl>
    </section>
  );
}
