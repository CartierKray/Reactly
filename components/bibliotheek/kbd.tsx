import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Kbd
 *
 * Toetsen die eruitzien als echte toetsen, met een dikkere onderrand.
 * KbdCombo zet er een paar achter elkaar met plusjes, voor sneltoetsen in
 * menu's, tooltips en uitleg.
 */

export function Kbd({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-b-2 border-neutral-200 bg-gradient-to-b from-white to-neutral-50 px-1.5 font-sans text-[11px] font-medium text-neutral-700 shadow-[0_1px_1px_rgba(0,0,0,0.04)] dark:border-white/15 dark:from-neutral-800 dark:to-neutral-900 dark:text-white/80",
        className,
      )}
      {...props}
    >
      {children}
    </kbd>
  );
}

export function KbdCombo({ keys, className }: { keys: string[]; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1", className)}>
      {keys.map((k, i) => (
        <React.Fragment key={`${k}-${i}`}>
          {i > 0 && <span className="text-xs text-neutral-400 dark:text-white/35">+</span>}
          <Kbd>{k}</Kbd>
        </React.Fragment>
      ))}
    </span>
  );
}
