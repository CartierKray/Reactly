import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Arrow Button
 *
 * Een knop met een rond pijlvlak dat bij hover uitgroeit tot de hele knop,
 * terwijl de tekst van kleur wisselt en de pijl doorschiet. Puur CSS, werkt
 * als <button> of (met asLink) als <a>.
 */

type Basis = { variant?: "dark" | "light"; children: React.ReactNode; className?: string };
export type ArrowButtonProps =
  | (Basis & { href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  | (Basis & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>);

function Pijl() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
      <path d="M3 8h9.5M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowButton({ variant = "dark", children, className, ...props }: ArrowButtonProps) {
  const donker = variant === "dark";
  const klassen = cn(
    "group/arrow relative isolate inline-flex h-12 items-center gap-3 overflow-hidden rounded-full border pl-6 pr-1.5 text-sm font-medium transition-colors duration-500",
    donker
      ? "border-neutral-950 bg-neutral-950 text-white hover:text-neutral-950 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:text-white"
      : "border-neutral-900/15 bg-white text-neutral-950 hover:text-white dark:border-white/15 dark:bg-neutral-950 dark:text-white dark:hover:text-neutral-950",
    className,
  );
  const inhoud = (
    <>
      <span className="relative z-10">{children}</span>
      <span
        className={cn(
          "relative grid size-9 place-items-center rounded-full",
          donker ? "bg-white text-neutral-950 dark:bg-neutral-950 dark:text-white" : "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 -z-10 rounded-full transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] group-hover/arrow:scale-[14]",
            donker ? "bg-white dark:bg-neutral-950" : "bg-neutral-950 dark:bg-white",
          )}
        />
        <span className="relative overflow-hidden">
          <span className="flex transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover/arrow:translate-x-full">
            <Pijl />
          </span>
          <span className="absolute inset-0 flex -translate-x-full transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover/arrow:translate-x-0">
            <Pijl />
          </span>
        </span>
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <a className={klassen} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {inhoud}
      </a>
    );
  }
  return (
    <button type="button" className={klassen} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inhoud}
    </button>
  );
}
