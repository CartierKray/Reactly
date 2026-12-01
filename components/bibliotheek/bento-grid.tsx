import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Bento Grid
 *
 * Een bento-raster met kaarten van verschillende maten. Elke kaart heeft een
 * eigen achtergrond (een beeld, een stukje interface), die bij hover
 * langzaam inzoomt terwijl de tekst omhoog schuift en de link verschijnt.
 */

export function BentoGrid({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("grid auto-rows-[15rem] grid-cols-1 gap-4 md:grid-cols-3", className)} {...props}>
      {children}
    </div>
  );
}

export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Titel van de kaart. */
  name: string;
  /** Korte uitleg onder de titel. */
  description: string;
  /** Icoon boven de titel. */
  icon?: React.ReactNode;
  /** Achtergrond van de kaart: een beeld of stukje interface. */
  background?: React.ReactNode;
  /** Link van de kaart. */
  href?: string;
  /** Tekst van de link. */
  cta?: string;
}

export function BentoCard({ name, description, icon, background, href, cta = "Meer weten", className, ...props }: BentoCardProps) {
  return (
    <div
      className={cn(
        "group/bento relative flex flex-col justify-end overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_12px_40px_-24px_rgb(0_0_0/0.3)] dark:border-white/10 dark:bg-neutral-950",
        className,
      )}
      {...props}
    >
      <div aria-hidden className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bento:scale-[1.04]">
        {background}
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent dark:from-neutral-950 dark:via-neutral-950/70" />
      <div className="relative z-10 p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bento:-translate-y-8">
        {icon && <div className="mb-3 text-neutral-700 dark:text-white/80 [&>svg]:size-6">{icon}</div>}
        <h3 className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{name}</h3>
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-white/60">{description}</p>
      </div>
      {href && (
        <a
          href={href}
          className="absolute bottom-5 left-6 z-10 translate-y-4 text-sm font-semibold text-neutral-950 opacity-0 transition-all duration-500 group-hover/bento:translate-y-0 group-hover/bento:opacity-100 dark:text-white"
        >
          {cta} →
        </a>
      )}
    </div>
  );
}
