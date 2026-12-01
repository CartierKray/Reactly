import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Team Card
 *
 * Een profielkaart voor teams en sprekers: avatar met een ring van kleurlicht
 * die bij hover gaat draaien, naam, rol, korte bio en links. Zonder foto
 * worden het initialen. Puur CSS (gebruikt de draai van Glow Card niet).
 */

export interface TeamCardLink {
  label: string;
  href: string;
  /** Een icoon (bijvoorbeeld uit lucide-react). */
  icon?: React.ReactNode;
}

export interface TeamCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  name: string;
  role: string;
  bio?: string;
  /** Foto (url); zonder foto initialen. */
  image?: string;
  /** Kleur van de ring en de gloed. */
  color?: string;
  links?: TeamCardLink[];
}

const initialen = (naam: string) =>
  naam
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function TeamCard({ name, role, bio, image, color = "#f59e0b", links = [], className, ...props }: TeamCardProps) {
  return (
    <div
      className={cn(
        "group/team relative isolate overflow-hidden rounded-3xl border border-neutral-200 bg-white p-7 text-center shadow-sm transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-neutral-950",
        className,
      )}
      style={{ ["--team" as string]: color }}
      {...props}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-32 opacity-60 transition-opacity duration-500 group-hover/team:opacity-100" style={{ background: `radial-gradient(70% 100% at 50% 0%, ${color}33, transparent)` }} />
      <div className="relative mx-auto size-24">
        <div
          aria-hidden
          className="absolute -inset-1 rounded-full opacity-80 transition-transform duration-[2.5s] ease-linear group-hover/team:rotate-[360deg]"
          style={{ background: `conic-gradient(from 0deg, ${color}, transparent 35%, ${color} 60%, transparent 85%, ${color})` }}
        />
        <div className="absolute inset-0 overflow-hidden rounded-full border-4 border-white bg-neutral-100 dark:border-neutral-950 dark:bg-neutral-900">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" className="size-full object-cover" />
          ) : (
            <span className="grid size-full place-items-center text-2xl font-semibold" style={{ color }}>
              {initialen(name)}
            </span>
          )}
        </div>
      </div>
      <p className="mt-5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{name}</p>
      <p className="mt-0.5 text-sm font-medium" style={{ color }}>
        {role}
      </p>
      {bio && <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-white/60">{bio}</p>}
      {links.length > 0 && (
        <div className="mt-5 flex justify-center gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-label={l.label}
              className="grid size-9 place-items-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-[var(--team)] hover:text-[var(--team)] dark:border-white/10 dark:text-white/70"
            >
              {l.icon ?? <span className="text-[11px] font-semibold">{l.label.slice(0, 2)}</span>}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
