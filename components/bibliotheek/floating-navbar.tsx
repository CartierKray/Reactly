"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Floating Navbar
 *
 * Een zwevende pil-navigatie die wegglijdt als je naar beneden scrolt en
 * terugkomt zodra je omhoog scrolt. Volgt de pagina of een eigen scrollvak
 * (target).
 */

export interface FloatingNavItem {
  label: string;
  href: string;
}

export interface FloatingNavbarProps extends React.HTMLAttributes<HTMLElement> {
  items: FloatingNavItem[];
  /** Een knop rechts. */
  cta?: { label: string; href: string };
  /** Een eigen scrollvak; zonder target volgt hij de pagina. */
  target?: React.RefObject<HTMLElement | null>;
  logo?: React.ReactNode;
}

export function FloatingNavbar({ items, cta, target, logo, className, ...props }: FloatingNavbarProps) {
  const [zichtbaar, setZichtbaar] = React.useState(true);
  const [gescrold, setGescrold] = React.useState(false);

  React.useEffect(() => {
    const el = target?.current ?? null;
    const bron: HTMLElement | Window = el ?? window;
    let vorige = 0;
    const opScroll = () => {
      const y = el ? el.scrollTop : window.scrollY;
      setGescrold(y > 8);
      if (Math.abs(y - vorige) < 6) return;
      setZichtbaar(y < vorige || y < 40);
      vorige = y;
    };
    bron.addEventListener("scroll", opScroll, { passive: true });
    return () => bron.removeEventListener("scroll", opScroll);
  }, [target]);

  return (
    <nav
      className={cn(
        "fixed inset-x-0 top-4 z-50 mx-auto flex w-fit items-center gap-1 rounded-full border border-neutral-200 bg-white/80 py-1.5 pl-4 pr-1.5 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] dark:border-white/10 dark:bg-neutral-900/80",
        gescrold && "shadow-[0_12px_40px_-12px_rgba(0,0,0,0.25)]",
        zichtbaar ? "translate-y-0 opacity-100" : "-translate-y-[150%] opacity-0",
        className,
      )}
      {...props}
    >
      {logo && <span className="mr-3 text-sm font-bold italic text-neutral-950 dark:text-white">{logo}</span>}
      {items.map((it) => (
        <a key={it.href} href={it.href} className="rounded-full px-3 py-2 text-sm text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:text-white/70 dark:hover:bg-white/10 dark:hover:text-white">
          {it.label}
        </a>
      ))}
      {cta && (
        <a href={cta.href} className="ml-2 rounded-full bg-neutral-950 px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">
          {cta.label}
        </a>
      )}
    </nav>
  );
}
