"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Accordion
 *
 * Vragen die soepel openvouwen tot precies de hoogte van hun inhoud (zonder
 * vaste maxima), met een plus die een min wordt. Eén tegelijk open of
 * meerdere; toegankelijk met de juiste ARIA en het toetsenbord.
 */

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  content: React.ReactNode;
}

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  items: AccordionItem[];
  /** "single": één tegelijk open; "multiple": meerdere. */
  type?: "single" | "multiple";
  /** Welke items bij het laden open staan. */
  defaultOpen?: string[];
}

export function Accordion({ items, type = "single", defaultOpen = [], className, ...props }: AccordionProps) {
  const [open, setOpen] = React.useState<string[]>(defaultOpen);
  const basis = React.useId();

  const wissel = (id: string) =>
    setOpen((nu) => (nu.includes(id) ? nu.filter((x) => x !== id) : type === "single" ? [id] : [...nu, id]));

  return (
    <div className={cn("divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        return (
          <div key={item.id} className="px-6">
            <h3>
              <button
                type="button"
                id={`${basis}-knop-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`${basis}-inhoud-${item.id}`}
                onClick={() => wissel(item.id)}
                className="group/acc flex w-full items-center justify-between gap-6 py-5 text-left text-[15px] font-medium text-neutral-950 outline-none focus-visible:text-indigo-600 dark:text-white"
              >
                {item.title}
                <span
                  className={cn(
                    "relative grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    isOpen ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-neutral-200 text-neutral-600 dark:border-white/15 dark:text-white/70",
                  )}
                >
                  <span className="absolute h-[1.5px] w-3 rounded bg-current" />
                  <span className={cn("absolute h-3 w-[1.5px] rounded bg-current transition-transform duration-300", isOpen && "rotate-90 scale-y-0")} />
                </span>
              </button>
            </h3>
            <div
              id={`${basis}-inhoud-${item.id}`}
              role="region"
              aria-labelledby={`${basis}-knop-${item.id}`}
              className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.2,.75,.2,1)] motion-reduce:transition-none", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}
            >
              <div className="overflow-hidden">
                <div className="pb-5 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
