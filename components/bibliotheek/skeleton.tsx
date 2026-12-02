import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Skeleton
 *
 * Laadvlakken met een zachte glans die eroverheen trekt, zodat de pagina
 * al vorm heeft terwijl de inhoud nog komt. Bouw er elke vorm mee na;
 * SkeletonText maakt in één keer een alinea.
 */

export function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative isolate overflow-hidden rounded-lg bg-neutral-200/70 before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/70 before:to-transparent motion-safe:before:animate-skeleton dark:bg-white/[0.06] dark:before:via-white/[0.07]",
        className,
      )}
      {...props}
    />
  );
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("space-y-2.5", className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={cn("h-3", i === lines - 1 ? "w-3/5" : "w-full")} />
      ))}
    </div>
  );
}
