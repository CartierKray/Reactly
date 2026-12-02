import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Not Found Section
 *
 * Een 404-pagina die niet als een doodlopende weg voelt: een groot,
 * omlijnd 404 met een zacht zwevende gloed, uitleg, een zoekveld en
 * snelle links. Het zoekveld is een gewoon formulier (GET), dus het werkt
 * zonder JavaScript.
 */

export interface NotFoundSectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  text?: string;
  /** Waar het zoekformulier naartoe gaat (GET met ?q=). */
  searchAction?: string;
  links?: { label: string; href: string }[];
}

export function NotFoundSection({
  title = "Deze pagina bestaat niet (meer)",
  text = "Misschien is hij verhuisd of klopt de link niet. Zoek hieronder of kies een van de populaire pagina's.",
  searchAction = "/zoeken",
  links = [],
  className,
  ...props
}: NotFoundSectionProps) {
  return (
    <section className={cn("relative isolate w-full overflow-hidden text-center", className)} {...props}>
      <div aria-hidden className="absolute left-1/2 top-6 -z-10 -ml-36 size-72 rounded-full bg-indigo-500/25 blur-3xl motion-safe:animate-notfound-float dark:bg-indigo-500/20" />
      <p
        aria-hidden
        className="select-none text-[9rem] font-bold leading-none tracking-tighter text-neutral-300 [-webkit-text-fill-color:transparent] md:text-[12rem] dark:text-white/25"
        style={{ WebkitTextStroke: "1.5px currentColor" }}
      >
        404
      </p>
      <h1 className="mx-auto -mt-4 max-w-xl text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h1>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-neutral-600 dark:text-white/60">{text}</p>
      <form action={searchAction} method="get" role="search" className="mx-auto mt-8 flex max-w-sm gap-2">
        <label className="flex h-11 flex-1 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 transition focus-within:border-neutral-400 dark:border-white/10 dark:bg-neutral-900 dark:focus-within:border-white/25">
          <svg viewBox="0 0 24 24" className="size-4 text-neutral-400 dark:text-white/40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input name="q" placeholder="Waar zoek je naar?" aria-label="Zoeken" className="w-full bg-transparent text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-white/35" />
        </label>
        <button type="submit" className="h-11 rounded-xl bg-neutral-950 px-4 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">
          Zoek
        </button>
      </form>
      {links.length > 0 && (
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex h-9 items-center rounded-full border border-neutral-200 px-4 text-sm text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50 dark:border-white/10 dark:text-white/70 dark:hover:bg-white/5">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
