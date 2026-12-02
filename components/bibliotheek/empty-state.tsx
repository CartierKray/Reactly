import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Empty State
 *
 * Wat je laat zien als er nog niets is: een icoon in een zwevend, gestippeld
 * rondje met zachte ringen, een vriendelijke kop, uitleg en één of twee
 * knoppen naar de volgende stap. Puur CSS.
 */

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  title: string;
  text?: string;
  actions?: React.ReactNode;
}

export function EmptyState({ icon, title, text, actions, className, ...props }: EmptyStateProps) {
  return (
    <div className={cn("flex w-full max-w-md flex-col items-center rounded-3xl border border-dashed border-neutral-300 px-6 py-12 text-center dark:border-white/15", className)} {...props}>
      <div className="relative grid size-20 place-items-center">
        <span aria-hidden className="absolute inset-0 rounded-full border border-neutral-200 motion-safe:animate-empty-ring dark:border-white/10" />
        <span aria-hidden className="absolute inset-0 rounded-full border border-neutral-200 motion-safe:animate-empty-ring [animation-delay:1.2s] dark:border-white/10" />
        <span className="relative grid size-14 place-items-center rounded-full border border-dashed border-neutral-300 bg-white text-neutral-500 shadow-sm motion-safe:animate-empty-float dark:border-white/20 dark:bg-neutral-900 dark:text-white/60 [&_svg]:size-6">
          {icon}
        </span>
      </div>
      <p className="mt-6 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{title}</p>
      {text && <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500 dark:text-white/50">{text}</p>}
      {actions && <div className="mt-6 flex flex-wrap justify-center gap-2">{actions}</div>}
    </div>
  );
}
