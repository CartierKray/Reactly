import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Status Badge
 *
 * Een compact label met een gekleurd stipje voor statussen als "Live",
 * "In review" of "Mislukt". Het stipje kan pulseren voor iets dat nu
 * gebeurt. Vijf tinten, werkt in licht en donker.
 */

const TINTEN = {
  success: "bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:text-emerald-300 dark:ring-emerald-400/25",
  warning: "bg-amber-500/10 text-amber-700 ring-amber-600/20 dark:text-amber-300 dark:ring-amber-400/25",
  error: "bg-red-500/10 text-red-700 ring-red-600/20 dark:text-red-300 dark:ring-red-400/25",
  info: "bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:text-sky-300 dark:ring-sky-400/25",
  neutral: "bg-neutral-500/10 text-neutral-700 ring-neutral-500/20 dark:text-white/70 dark:ring-white/15",
};
const STIP = { success: "bg-emerald-500", warning: "bg-amber-500", error: "bg-red-500", info: "bg-sky-500", neutral: "bg-neutral-400" };

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: keyof typeof TINTEN;
  /** Laat het stipje pulseren. */
  pulse?: boolean;
  dot?: boolean;
}

export function StatusBadge({ tone = "neutral", pulse = false, dot = true, className, children, ...props }: StatusBadgeProps) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium ring-1 ring-inset", TINTEN[tone], className)} {...props}>
      {dot && (
        <span className="relative flex size-1.5">
          {pulse && <span className={cn("absolute inset-0 rounded-full opacity-75 motion-safe:animate-ping", STIP[tone])} />}
          <span className={cn("relative size-1.5 rounded-full", STIP[tone])} />
        </span>
      )}
      {children}
    </span>
  );
}
