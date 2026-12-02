"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Header Nav
 *
 * Een complete kopbalk: logo, links met een zacht blokje dat meeschuift
 * naar waar je met je muis bent, en een knop. Bij scrollen wordt hij een
 * glazen balk met schaduw. Op telefoons een hamburger met een menu dat
 * openklapt. Escape sluit het menu.
 */

export interface HeaderNavProps extends React.HTMLAttributes<HTMLElement> {
  logo: React.ReactNode;
  links: { label: string; href: string }[];
  cta?: { label: string; href: string };
}

export function HeaderNav({ logo, links, cta, className, ...props }: HeaderNavProps) {
  const [open, setOpen] = React.useState(false);
  const [gescrold, setGescrold] = React.useState(false);
  const [blok, setBlok] = React.useState<{ x: number; w: number } | null>(null);
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let p: HTMLElement | null = el.parentElement;
    while (p && p !== document.body && !["auto", "scroll"].includes(getComputedStyle(p).overflowY)) p = p.parentElement;
    const bron: HTMLElement | Window = p && p !== document.body ? p : window;
    const meet = () => setGescrold((bron instanceof Window ? window.scrollY : (bron as HTMLElement).scrollTop) > 8);
    meet();
    bron.addEventListener("scroll", meet, { passive: true });
    const toets = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", toets);
    return () => {
      bron.removeEventListener("scroll", meet);
      document.removeEventListener("keydown", toets);
    };
  }, []);

  return (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-40 w-full border-b transition-[background-color,border-color,box-shadow] duration-300",
        gescrold ? "border-neutral-200/80 bg-white/80 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-neutral-950/80" : "border-transparent bg-transparent",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <div className="shrink-0">{logo}</div>
        <nav aria-label="Hoofdmenu" className="relative hidden md:block" onPointerLeave={() => setBlok(null)}>
          <span
            aria-hidden
            className={cn("absolute top-1/2 h-9 -translate-y-1/2 rounded-full bg-neutral-100 transition-all duration-300 ease-out dark:bg-white/10", blok ? "opacity-100" : "opacity-0")}
            style={{ left: blok?.x ?? 0, width: blok?.w ?? 0 }}
          />
          <ul className="relative flex items-center">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onPointerEnter={(e) => setBlok({ x: e.currentTarget.offsetLeft, w: e.currentTarget.offsetWidth })}
                  className="relative block px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:text-white/70 dark:hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {cta && (
            <a href={cta.href} className="hidden h-10 items-center rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-800 sm:inline-flex dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">
              {cta.label}
            </a>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((o) => !o)}
            className="relative grid size-10 place-items-center rounded-xl text-neutral-900 transition hover:bg-neutral-100 md:hidden dark:text-white dark:hover:bg-white/10"
          >
            <span className={cn("absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300", open ? "rotate-45" : "-translate-y-[5px]")} />
            <span className={cn("absolute h-[2px] w-5 rounded-full bg-current transition-all duration-300", open ? "-rotate-45" : "translate-y-[5px]")} />
          </button>
        </div>
      </div>
      <div className={cn("grid transition-[grid-template-rows] duration-500 md:hidden", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div
          className="overflow-hidden"
          ref={(el) => {
            el?.toggleAttribute("inert", !open);
          }}
        >
          <ul className="space-y-1 border-t border-neutral-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-neutral-950">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 text-base font-medium text-neutral-900 hover:bg-neutral-100 dark:text-white dark:hover:bg-white/10">
                  {l.label}
                </a>
              </li>
            ))}
            {cta && (
              <li className="pt-2">
                <a href={cta.href} className="flex h-11 items-center justify-center rounded-xl bg-neutral-950 text-sm font-semibold text-white dark:bg-white dark:text-neutral-950">
                  {cta.label}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
    </header>
  );
}
