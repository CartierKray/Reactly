import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Feature Card
 *
 * Een kenmerk met icoon, titel en tekst. Bij hover glijdt er een
 * kleurverloop langs de rand en licht het icoon op. Puur CSS, ook als
 * servercomponent; als link met href.
 */

export interface FeatureCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Maakt van de kaart een link. */
  href?: string;
  /** Kleur van het accent. */
  color?: string;
}

export function FeatureCard({ icon, title, description, href, color = "#6366f1", className, ...props }: FeatureCardProps) {
  const Tag = (href ? "a" : "div") as React.ElementType;
  return (
    <Tag
      href={href}
      className={cn(
        "group/feat relative block overflow-hidden rounded-3xl bg-[length:250%_100%] bg-[position:100%_0] p-px transition-[background-position] duration-700 ease-[cubic-bezier(.2,.75,.2,1)] hover:bg-[position:0_0]",
        className,
      )}
      style={{ backgroundImage: `linear-gradient(110deg, ${color}, #ec4899 30%, rgb(163 163 163 / 0.35) 45%, rgb(163 163 163 / 0.35))` }}
      {...props}
    >
      <div className="relative h-full rounded-[calc(1.5rem-1px)] bg-white p-6 dark:bg-neutral-950">
        {icon && (
          <span
            className="relative grid size-11 place-items-center rounded-2xl border border-neutral-200 text-neutral-700 transition-[color,background-color,border-color,transform] duration-500 group-hover/feat:-rotate-6 group-hover/feat:scale-110 group-hover/feat:border-transparent group-hover/feat:text-white dark:border-white/10 dark:text-white/80 [&>svg]:size-5"
            style={{ ["--feat" as string]: color }}
          >
            <span className="absolute size-11 rounded-2xl opacity-0 transition-opacity duration-500 group-hover/feat:opacity-100" style={{ background: color }} />
            <span className="relative">{icon}</span>
          </span>
        )}
        <p className="mt-5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{title}</p>
        {description && <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{description}</p>}
      </div>
    </Tag>
  );
}
