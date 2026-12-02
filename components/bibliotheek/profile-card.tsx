import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Profile Card
 *
 * Een profielkaart met een gekleurde banner, een avatar die eroverheen
 * valt, statistieken, vaardigheden en twee knoppen. Zonder foto worden het
 * initialen op een verloop. Puur CSS, ook als servercomponent.
 */

export interface ProfileCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  role: string;
  location?: string;
  /** Foto (url); zonder foto initialen. */
  image?: string;
  /** Kleur van banner en avatar. */
  color?: string;
  stats?: { label: string; value: string }[];
  skills?: string[];
  /** De twee knoppen onderaan. */
  actions?: React.ReactNode;
}

const initialen = (naam: string) =>
  naam
    .split(" ")
    .filter(Boolean)
    .map((d) => d[0])
    .filter((l) => l === l.toUpperCase())
    .slice(0, 2)
    .join("");

export function ProfileCard({ name, role, location, image, color = "#6366f1", stats = [], skills = [], actions, className, ...props }: ProfileCardProps) {
  return (
    <div className={cn("w-full max-w-xs overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="relative h-24" style={{ background: `radial-gradient(circle at 20% 30%, ${color}, transparent 60%), radial-gradient(circle at 85% 70%, color-mix(in oklab, ${color}, white 35%), transparent 55%), color-mix(in oklab, ${color}, black 30%)` }}>
        <div aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:12px_12px]" />
      </div>
      <div className="px-5 pb-5">
        <div className="-mt-10 flex items-end justify-between">
          <span className="grid size-20 place-items-center overflow-hidden rounded-2xl border-4 border-white text-xl font-semibold text-white shadow-md dark:border-neutral-950" style={{ background: `linear-gradient(135deg, ${color}, color-mix(in oklab, ${color}, black 35%))` }}>
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={image} alt="" className="size-full object-cover" />
            ) : (
              initialen(name)
            )}
          </span>
          {location && (
            <span className="mb-1 inline-flex items-center gap-1 text-xs text-neutral-500 dark:text-white/45">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
                <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
                <circle cx="12" cy="10" r="2.3" />
              </svg>
              {location}
            </span>
          )}
        </div>
        <p className="mt-3 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{name}</p>
        <p className="text-sm text-neutral-500 dark:text-white/55">{role}</p>

        {stats.length > 0 && (
          <dl className="mt-4 grid grid-cols-3 divide-x divide-neutral-100 rounded-2xl bg-neutral-50 py-3 text-center dark:divide-white/[0.06] dark:bg-white/[0.04]">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="text-[11px] text-neutral-500 dark:text-white/45">{s.label}</dt>
                <dd className="text-sm font-semibold tabular-nums text-neutral-950 dark:text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {skills.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {skills.map((s) => (
              <li key={s} className="rounded-full border border-neutral-200 px-2.5 py-1 text-xs text-neutral-600 dark:border-white/10 dark:text-white/65">
                {s}
              </li>
            ))}
          </ul>
        )}

        {actions && <div className="mt-5 grid grid-cols-2 gap-2">{actions}</div>}
      </div>
    </div>
  );
}
