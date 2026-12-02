import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Team Section
 *
 * Een teampagina-blok: kop en intro, daaronder de mensen in een raster.
 * Bij hover schuift er een balk met links omhoog over de foto. Zonder foto
 * worden het initialen op een eigen kleurverloop. Puur CSS.
 */

export interface TeamMember {
  name: string;
  role: string;
  image?: string;
  color?: string;
  links?: { label: string; href: string; icon: React.ReactNode }[];
}

export interface TeamSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  intro?: string;
  members: TeamMember[];
}

const initialen = (naam: string) =>
  naam
    .split(" ")
    .filter(Boolean)
    .map((d) => d[0])
    .filter((l) => l === l.toUpperCase())
    .slice(0, 2)
    .join("");

export function TeamSection({ eyebrow = "Ons team", title = "De mensen achter je project", intro, members, className, ...props }: TeamSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
        {intro && <p className="mt-4 leading-relaxed text-neutral-600 dark:text-white/60">{intro}</p>}
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-4">
        {members.map((m) => {
          const kleur = m.color ?? "#6366f1";
          return (
            <li key={m.name} className="group">
              <div
                className="relative aspect-[4/5] overflow-hidden rounded-3xl"
                style={m.image ? undefined : { background: `radial-gradient(circle at 30% 20%, color-mix(in oklab, ${kleur}, white 30%), transparent 60%), linear-gradient(160deg, ${kleur}, color-mix(in oklab, ${kleur}, black 45%))` }}
              >
                {m.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.image} alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center text-4xl font-semibold text-white/90 transition-transform duration-700 group-hover:scale-105">{initialen(m.name)}</span>
                )}
                {m.links && m.links.length > 0 && (
                  <div className="absolute inset-x-3 bottom-3 flex translate-y-[130%] justify-center gap-2 rounded-2xl bg-white/90 p-2 backdrop-blur transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.3,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 dark:bg-neutral-900/90">
                    {m.links.map((l) => (
                      <a key={l.label} href={l.href} aria-label={`${l.label} van ${m.name}`} className="grid size-8 place-items-center rounded-xl text-neutral-700 transition hover:bg-neutral-950 hover:text-white dark:text-white/75 dark:hover:bg-white dark:hover:text-neutral-950 [&_svg]:size-4">
                        {l.icon}
                      </a>
                    ))}
                  </div>
                )}
              </div>
              <p className="mt-3 font-semibold text-neutral-950 dark:text-white">{m.name}</p>
              <p className="text-sm text-neutral-500 dark:text-white/50">{m.role}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
