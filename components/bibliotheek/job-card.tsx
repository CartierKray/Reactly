import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Job Card
 *
 * Een vacaturekaart: bedrijf en functie, plaats, uren en salaris als labels,
 * een korte omschrijving en een knop die bij hover een pijltje laat zien.
 * Voor een werkenbij-pagina of vacaturebank. Puur CSS.
 */

export interface JobCardProps extends React.HTMLAttributes<HTMLDivElement> {
  company: string;
  title: string;
  location?: string;
  hours?: string;
  salary?: string;
  description?: string;
  posted?: string;
  href?: string;
  color?: string;
}

export function JobCard({ company, title, location, hours, salary, description, posted, href = "#", color = "#0ea5e9", className, ...props }: JobCardProps) {
  const labels = [location, hours, salary].filter(Boolean) as string[];
  return (
    <div className={cn("group w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-900/5 dark:border-white/10 dark:bg-neutral-950 dark:hover:border-white/20", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl text-base font-bold text-white" style={{ background: color }}>
            {company.charAt(0)}
          </span>
          <div>
            <p className="text-sm text-neutral-500 dark:text-white/50">{company}</p>
            <p className="font-semibold tracking-tight text-neutral-950 dark:text-white">{title}</p>
          </div>
        </div>
        {posted && <span className="shrink-0 text-xs text-neutral-400 dark:text-white/40">{posted}</span>}
      </div>
      {labels.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {labels.map((l) => (
            <li key={l} className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:bg-white/[0.07] dark:text-white/70">
              {l}
            </li>
          ))}
        </ul>
      )}
      {description && <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{description}</p>}
      <a href={href} className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">
        Bekijk vacature
        <svg viewBox="0 0 24 24" className="size-4 -translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </a>
    </div>
  );
}
