import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Project Card
 *
 * Een projectkaart voor een dashboard: status, voortgangsbalk die zich
 * vult, taken, deadline en het team als overlappende avatars. Kleurt mee
 * met een tint per project. Puur CSS.
 */

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  client?: string;
  /** Voortgang van 0 tot 100. */
  progress: number;
  status?: string;
  /** Afgeronde en totale taken. */
  tasks?: [number, number];
  due?: string;
  team?: string[];
  color?: string;
}

const initialen = (naam: string) =>
  naam
    .split(" ")
    .filter(Boolean)
    .map((d) => d[0])
    .filter((l) => l === l.toUpperCase())
    .slice(0, 2)
    .join("");

const TINTEN = ["#6366f1", "#f59e0b", "#10b981", "#ec4899", "#0ea5e9"];

export function ProjectCard({ title, client, progress, status = "Bezig", tasks, due, team = [], color = "#6366f1", className, ...props }: ProjectCardProps) {
  const v = Math.min(100, Math.max(0, progress));
  return (
    <div className={cn("w-full max-w-xs rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-10 place-items-center rounded-xl text-sm font-bold text-white" style={{ background: color }}>
          {title.charAt(0)}
        </span>
        <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ color, background: `${color}1a` }}>
          {status}
        </span>
      </div>
      <p className="mt-4 font-semibold tracking-tight text-neutral-950 dark:text-white">{title}</p>
      {client && <p className="text-sm text-neutral-500 dark:text-white/50">{client}</p>}

      <div className="mt-5">
        <div className="flex justify-between text-xs">
          <span className="text-neutral-500 dark:text-white/50">Voortgang</span>
          <span className="font-semibold tabular-nums text-neutral-950 dark:text-white">{v}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-100 dark:bg-white/[0.08]" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={`Voortgang ${title}`}>
          <div className="h-full origin-left rounded-full motion-safe:animate-project-fill" style={{ width: `${v}%`, background: `linear-gradient(90deg, ${color}, color-mix(in oklab, ${color}, white 30%))` }} />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 dark:border-white/[0.06]">
        <div className="flex -space-x-2">
          {team.slice(0, 4).map((n, i) => (
            <span key={n} title={n} className="grid size-8 place-items-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white dark:ring-neutral-950" style={{ background: TINTEN[i % TINTEN.length] }}>
              {initialen(n)}
            </span>
          ))}
          {team.length > 4 && <span className="grid size-8 place-items-center rounded-full bg-neutral-100 text-[11px] font-semibold text-neutral-600 ring-2 ring-white dark:bg-white/10 dark:text-white/70 dark:ring-neutral-950">+{team.length - 4}</span>}
        </div>
        <div className="text-right text-xs text-neutral-500 dark:text-white/50">
          {tasks && (
            <p>
              <span className="font-semibold tabular-nums text-neutral-950 dark:text-white">{tasks[0]}</span>/{tasks[1]} taken
            </p>
          )}
          {due && <p>{due}</p>}
        </div>
      </div>
    </div>
  );
}
