"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Animated Tabs
 *
 * Tabs met een pil die soepel naar de gekozen tab glijdt en panelen die
 * zacht invloeien. Volledig toegankelijk: pijltjestoetsen, Home/End en de
 * juiste ARIA-rollen.
 */

export interface AnimatedTab {
  id: string;
  label: React.ReactNode;
  content: React.ReactNode;
}

export interface AnimatedTabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tabs: AnimatedTab[];
  defaultTab?: string;
  onChange?: (id: string) => void;
  /** Klassen voor de rij met tabs. */
  listClassName?: string;
}

export function AnimatedTabs({ tabs, defaultTab, onChange, listClassName, className, ...props }: AnimatedTabsProps) {
  const [actief, setActief] = React.useState(defaultTab ?? tabs[0]?.id);
  const [pil, setPil] = React.useState<{ left: number; width: number } | null>(null);
  const knoppen = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const basis = React.useId();

  const meet = React.useCallback(() => {
    const el = actief ? knoppen.current[actief] : null;
    if (el) setPil({ left: el.offsetLeft, width: el.offsetWidth });
  }, [actief]);

  React.useLayoutEffect(meet, [meet]);
  React.useEffect(() => {
    window.addEventListener("resize", meet);
    return () => window.removeEventListener("resize", meet);
  }, [meet]);

  const kies = (id: string) => {
    setActief(id);
    onChange?.(id);
    knoppen.current[id]?.focus();
  };

  const toets = (e: React.KeyboardEvent) => {
    const i = tabs.findIndex((t) => t.id === actief);
    const naar = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (naar === undefined) return;
    e.preventDefault();
    kies(tabs[(naar + tabs.length) % tabs.length].id);
  };

  return (
    <div className={className} {...props}>
      <div role="tablist" onKeyDown={toets} className={cn("relative inline-flex rounded-full border border-neutral-200 bg-neutral-100 p-1 dark:border-white/10 dark:bg-white/5", listClassName)}>
        {pil && (
          <span
            aria-hidden
            className="absolute inset-y-1 rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.12)] transition-[left,width] duration-500 ease-[cubic-bezier(.2,.75,.2,1)] dark:bg-white/15"
            style={{ left: pil.left, width: pil.width }}
          />
        )}
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              knoppen.current[t.id] = el;
            }}
            type="button"
            role="tab"
            id={`${basis}-tab-${t.id}`}
            aria-selected={actief === t.id}
            aria-controls={`${basis}-paneel-${t.id}`}
            tabIndex={actief === t.id ? 0 : -1}
            onClick={() => kies(t.id)}
            className={cn(
              "relative z-10 rounded-full px-4 py-2 text-sm font-medium outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-indigo-500/50",
              actief === t.id ? "text-neutral-950 dark:text-white" : "text-neutral-500 hover:text-neutral-800 dark:text-white/55 dark:hover:text-white/85",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) =>
        t.id === actief ? (
          <div
            key={t.id}
            role="tabpanel"
            id={`${basis}-paneel-${t.id}`}
            aria-labelledby={`${basis}-tab-${t.id}`}
            className="mt-6 animate-[tabs-in_0.5s_cubic-bezier(.2,.75,.2,1)] motion-reduce:animate-none"
          >
            {t.content}
          </div>
        ) : null,
      )}
      <style>{`@keyframes tabs-in { from { opacity: 0; transform: translateY(6px); filter: blur(3px); } }`}</style>
    </div>
  );
}
