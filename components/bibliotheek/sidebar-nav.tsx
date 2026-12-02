"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Sidebar Nav
 *
 * Een zijbalk voor een dashboard: iconen met labels, tellers en een blokje
 * dat naar het actieve item glijdt. Klapt in tot alleen iconen, met de
 * labels dan als tooltip.
 */

export interface SidebarItem {
  label: string;
  icon: React.ReactNode;
  badge?: string | number;
  href?: string;
}

export interface SidebarNavProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  items: SidebarItem[];
  /** Logo of beeldmerk bovenaan. */
  brandMark?: React.ReactNode;
  brandName?: string;
  /** Inhoud onderaan, bijvoorbeeld een profiel. */
  footer?: React.ReactNode;
  active?: number;
  defaultActive?: number;
  onSelect?: (index: number) => void;
  defaultCollapsed?: boolean;
}

const RIJ = 44;

export function SidebarNav({ items, brandMark, brandName = "Reactly", footer, active, defaultActive = 0, onSelect, defaultCollapsed = false, className, ...props }: SidebarNavProps) {
  const [eigen, setEigen] = React.useState(defaultActive);
  const [klein, setKlein] = React.useState(defaultCollapsed);
  const huidig = active ?? eigen;

  const kies = (i: number) => {
    if (active === undefined) setEigen(i);
    onSelect?.(i);
  };

  return (
    <aside
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white p-3 shadow-sm transition-[width] duration-500 ease-[cubic-bezier(0.3,0.9,0.3,1)] dark:border-white/10 dark:bg-neutral-950",
        klein ? "w-[4.25rem]" : "w-60",
        className,
      )}
      {...props}
    >
      <div className="flex h-10 items-center gap-3 px-1">
        <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-neutral-950 text-sm font-bold italic text-white dark:bg-white dark:text-neutral-950">
          {brandMark ?? brandName.charAt(0)}
        </span>
        <span className={cn("whitespace-nowrap text-sm font-semibold text-neutral-950 transition-opacity duration-300 dark:text-white", klein && "opacity-0")}>{brandName}</span>
      </div>

      <nav aria-label="Hoofdmenu" className="mt-5 flex-1">
        <ul className="relative grid gap-1">
          <li
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-10 rounded-xl bg-neutral-100 transition-transform duration-500 ease-[cubic-bezier(0.3,1.2,0.4,1)] dark:bg-white/[0.08]"
            style={{ transform: `translateY(${huidig * RIJ}px)` }}
          />
          {items.map((item, i) => {
            const Tag = item.href ? "a" : "button";
            return (
              <li key={item.label} className="relative">
                <Tag
                  {...(item.href ? { href: item.href } : { type: "button" as const })}
                  onClick={() => kies(i)}
                  title={klein ? item.label : undefined}
                  aria-current={i === huidig ? "page" : undefined}
                  className={cn(
                    "flex h-10 w-full items-center gap-3 rounded-xl px-2.5 text-sm font-medium transition-colors [&_svg]:size-[18px] [&_svg]:shrink-0",
                    i === huidig ? "text-neutral-950 dark:text-white" : "text-neutral-500 hover:text-neutral-900 dark:text-white/50 dark:hover:text-white",
                  )}
                >
                  <span className="relative">
                    {item.icon}
                    {item.badge !== undefined && klein && <span className="absolute -right-1 -top-1 size-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-neutral-950" />}
                  </span>
                  <span className={cn("flex-1 whitespace-nowrap text-left transition-opacity duration-300", klein && "opacity-0")}>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className={cn("rounded-full bg-neutral-950 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-white transition-opacity duration-300 dark:bg-white dark:text-neutral-950", klein && "opacity-0")}>
                      {item.badge}
                    </span>
                  )}
                </Tag>
              </li>
            );
          })}
        </ul>
      </nav>

      {footer && <div className={cn("mb-2 transition-opacity duration-300", klein && "opacity-0")}>{footer}</div>}
      <button
        type="button"
        onClick={() => setKlein((k) => !k)}
        aria-label={klein ? "Menu uitklappen" : "Menu inklappen"}
        aria-expanded={!klein}
        className="flex h-10 items-center gap-3 rounded-xl px-2.5 text-sm text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 dark:text-white/50 dark:hover:bg-white/[0.08] dark:hover:text-white"
      >
        <svg viewBox="0 0 24 24" className={cn("size-[18px] shrink-0 transition-transform duration-500", klein && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3.5" y="4" width="17" height="16" rx="3" />
          <path d="M9.5 4v16M15.5 10l-2 2 2 2" />
        </svg>
        <span className={cn("whitespace-nowrap transition-opacity duration-300", klein && "opacity-0")}>Inklappen</span>
      </button>
    </aside>
  );
}
