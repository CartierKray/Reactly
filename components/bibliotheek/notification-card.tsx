import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Notification Card
 *
 * Een melding zoals op je telefoon: glazen kaart met app-icoon, naam, tijd,
 * titel en tekst. Stapel er een paar voor een levendige hero of een
 * "zo werkt het"-blok. Schuift zacht in, puur CSS.
 */

export interface NotificationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  app: string;
  icon: React.ReactNode;
  /** Kleur van het app-icoon. */
  color?: string;
  title: string;
  text: string;
  time?: string;
  /** Vertraging van het inschuiven in ms. */
  delay?: number;
}

export function NotificationCard({ app, icon, color = "#22c55e", title, text, time = "nu", delay = 0, className, style, ...props }: NotificationCardProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm gap-3 rounded-[1.4rem] border border-white/40 bg-white/75 p-3.5 shadow-lg shadow-neutral-900/10 backdrop-blur-xl motion-safe:animate-notif-in dark:border-white/10 dark:bg-neutral-800/70 dark:shadow-black/30",
        className,
      )}
      style={{ animationDelay: `${delay}ms`, ...style }}
      {...props}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white shadow-sm [&_svg]:size-5" style={{ background: color }}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <p className="truncate text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-white/45">{app}</p>
          <p className="shrink-0 text-xs text-neutral-400 dark:text-white/40">{time}</p>
        </div>
        <p className="mt-0.5 truncate text-sm font-semibold text-neutral-950 dark:text-white">{title}</p>
        <p className="line-clamp-2 text-sm text-neutral-600 dark:text-white/65">{text}</p>
      </div>
    </div>
  );
}
