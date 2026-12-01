"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hover Reveal List
 *
 * Een lijst (cases, projecten, diensten) waarbij een voorbeeldkaart je muis
 * volgt zodra je over een regel gaat. Strak en redactioneel, zoals bij
 * de mooiste studio's.
 */

export interface HoverRevealItem {
  title: string;
  meta?: string;
  /** Afbeelding (url); zonder afbeelding een kleur. */
  image?: string;
  color?: string;
  href?: string;
}

export interface HoverRevealListProps extends React.HTMLAttributes<HTMLDivElement> {
  items: HoverRevealItem[];
}

export function HoverRevealList({ items, className, ...props }: HoverRevealListProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [actief, setActief] = React.useState<number | null>(null);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      }}
      onPointerLeave={() => setActief(null)}
      {...props}
    >
      <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/10 dark:border-white/10">
        {items.map((it, i) => (
          <li key={it.title} onPointerEnter={() => setActief(i)}>
            <a href={it.href ?? "#"} className="group/rij flex items-baseline justify-between gap-6 py-5 transition-colors">
              <span className={cn("text-2xl font-semibold tracking-tight transition-all duration-300 md:text-4xl", actief === null || actief === i ? "text-neutral-950 dark:text-white" : "text-neutral-300 dark:text-white/25", actief === i && "translate-x-2")}>
                {it.title}
              </span>
              {it.meta && <span className="shrink-0 text-sm text-neutral-500 dark:text-white/50">{it.meta}</span>}
            </a>
          </li>
        ))}
      </ul>
      <div
        aria-hidden
        className={cn("pointer-events-none absolute left-0 top-0 h-40 w-56 overflow-hidden rounded-2xl shadow-2xl transition-[opacity,transform] duration-300 ease-out", actief === null ? "scale-90 opacity-0" : "scale-100 opacity-100")}
        style={{ transform: `translate(${pos.x + 24}px, ${pos.y - 80}px)` }}
      >
        {items.map((it, i) => (
          <div key={it.title} className={cn("absolute inset-0 transition-opacity duration-300", actief === i ? "opacity-100" : "opacity-0")} style={{ background: it.image ? undefined : (it.color ?? "#6366f1") }}>
            {it.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={it.image} alt="" className="size-full object-cover" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
