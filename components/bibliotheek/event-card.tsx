import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Event Card
 *
 * Een evenementkaart met een datumblok (dag en maand), titel, tijd, plaats,
 * wie er al komen en een knop. Het datumblok kleurt mee met je tint. Voor
 * agenda's, webinars en workshops. Puur CSS.
 */

export interface EventCardProps extends React.HTMLAttributes<HTMLDivElement> {
  day: string;
  month: string;
  title: string;
  time?: string;
  location?: string;
  /** Aantal aanmeldingen. */
  attendees?: number;
  cta?: string;
  href?: string;
  color?: string;
  tag?: string;
}

const TINTEN = ["#6366f1", "#f59e0b", "#10b981", "#ec4899"];

export function EventCard({ day, month, title, time, location, attendees, cta = "Aanmelden", href = "#", color = "#6366f1", tag, className, ...props }: EventCardProps) {
  return (
    <div className={cn("flex w-full max-w-md gap-4 rounded-3xl border border-neutral-200 bg-white p-4 dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-2xl py-3 text-white" style={{ background: `linear-gradient(160deg, ${color}, color-mix(in oklab, ${color}, black 30%))` }}>
        <span className="text-2xl font-semibold leading-none tabular-nums">{day}</span>
        <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-white/80">{month}</span>
      </div>
      <div className="min-w-0 flex-1">
        {tag && (
          <span className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider" style={{ color, background: `${color}1a` }}>
            {tag}
          </span>
        )}
        <p className="mt-1 font-semibold leading-snug tracking-tight text-neutral-950 dark:text-white">{title}</p>
        <p className="mt-1 text-sm text-neutral-500 dark:text-white/50">
          {time}
          {time && location && " · "}
          {location}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          {attendees !== undefined ? (
            <span className="flex items-center gap-2">
              <span className="flex -space-x-1.5">
                {TINTEN.slice(0, Math.min(4, attendees)).map((t) => (
                  <span key={t} className="size-5 rounded-full ring-2 ring-white dark:ring-neutral-950" style={{ background: t }} />
                ))}
              </span>
              <span className="text-xs text-neutral-500 dark:text-white/45">{attendees} aanmeldingen</span>
            </span>
          ) : (
            <span />
          )}
          <a href={href} className="inline-flex h-8 items-center rounded-lg bg-neutral-950 px-3 text-xs font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">
            {cta}
          </a>
        </div>
      </div>
    </div>
  );
}
