"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Tabs Vertical
 *
 * Tabbladen onder elkaar met een balkje dat naar het actieve tabblad glijdt,
 * en de inhoud ernaast die zacht invloeit. Voor instellingen, documentatie
 * of een dienstenoverzicht. Pijltjes omhoog en omlaag werken; op telefoons
 * staan de tabbladen boven de inhoud.
 */

export interface VerticalTab {
  label: string;
  description?: string;
  content: React.ReactNode;
}

export interface TabsVerticalProps extends React.HTMLAttributes<HTMLDivElement> {
  tabs: VerticalTab[];
  defaultIndex?: number;
}

const useLayout = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

export function TabsVertical({ tabs, defaultIndex = 0, className, ...props }: TabsVerticalProps) {
  const [actief, setActief] = React.useState(defaultIndex);
  const knoppen = React.useRef<(HTMLButtonElement | null)[]>([]);
  const id = React.useId();
  const [balk, setBalk] = React.useState({ top: 0, hoogte: 0 });

  useLayout(() => {
    const k = knoppen.current[actief];
    if (k) setBalk({ top: k.offsetTop, hoogte: k.offsetHeight });
  }, [actief]);

  return (
    <div className={cn("grid gap-6 md:grid-cols-[15rem_1fr]", className)} {...props}>
      <div
        role="tablist"
        aria-orientation="vertical"
        className="relative flex flex-col gap-1 border-l border-neutral-200 dark:border-white/10"
        onKeyDown={(e) => {
          const stap = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
          if (!stap) return;
          e.preventDefault();
          const volgende = (actief + stap + tabs.length) % tabs.length;
          setActief(volgende);
          knoppen.current[volgende]?.focus();
        }}
      >
        <span aria-hidden className="absolute -left-px w-0.5 rounded-full bg-neutral-950 transition-all duration-300 ease-[cubic-bezier(0.3,1.2,0.5,1)] dark:bg-white" style={{ top: balk.top, height: balk.hoogte }} />
        {tabs.map((t, i) => (
          <button
            key={t.label}
            ref={(el) => {
              knoppen.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === actief}
            aria-controls={`${id}-paneel`}
            tabIndex={i === actief ? 0 : -1}
            onClick={() => setActief(i)}
            className={cn("rounded-r-xl px-4 py-2.5 text-left transition-colors", i === actief ? "bg-neutral-100 dark:bg-white/[0.06]" : "hover:bg-neutral-50 dark:hover:bg-white/[0.03]")}
          >
            <span className={cn("block text-sm font-semibold", i === actief ? "text-neutral-950 dark:text-white" : "text-neutral-600 dark:text-white/60")}>{t.label}</span>
            {t.description && <span className="mt-0.5 block text-xs text-neutral-500 dark:text-white/45">{t.description}</span>}
          </button>
        ))}
      </div>
      <div key={actief} id={`${id}-paneel`} role="tabpanel" aria-labelledby={`${id}-tab-${actief}`} className="motion-safe:animate-tabs-in">
        {tabs[actief]?.content}
      </div>
    </div>
  );
}
