import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Browser Frame
 *
 * Een nette browserrand om een screenshot of live voorbeeld: stoplichtjes,
 * terug- en vooruitknoppen, een adresbalk met slotje en je eigen inhoud
 * eronder. Licht en donker, puur CSS.
 */

export interface BrowserFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  url?: string;
}

export function BrowserFrame({ url = "reactly.nl", className, children, ...props }: BrowserFrameProps) {
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-900/10 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/40", className)} {...props}>
      <div className="flex items-center gap-3 border-b border-neutral-200 bg-neutral-50 px-4 py-2.5 dark:border-white/[0.07] dark:bg-white/[0.03]">
        <div className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="hidden gap-1 text-neutral-400 sm:flex dark:text-white/30" aria-hidden>
          <svg viewBox="0 0 16 16" className="size-4">
            <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg viewBox="0 0 16 16" className="size-4">
            <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="mx-auto flex h-7 w-full max-w-sm items-center justify-center gap-1.5 rounded-lg bg-white px-3 text-xs text-neutral-500 ring-1 ring-neutral-200 dark:bg-neutral-950 dark:text-white/50 dark:ring-white/10">
          <svg viewBox="0 0 24 24" className="size-3" fill="currentColor" aria-hidden>
            <path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V8a3 3 0 0 0-6 0z" />
          </svg>
          <span className="truncate">{url}</span>
        </div>
        <span className="hidden w-[3.25rem] sm:block" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
