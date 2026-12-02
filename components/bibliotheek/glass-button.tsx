import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glass Button
 *
 * Een knop van mat glas voor op foto's, video en kleurrijke vlakken: zachte
 * vervaging, een lichte bovenrand en een glans die bij hover voorbij trekt.
 * Puur CSS, ook als servercomponent.
 */

export function GlassButton({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        "group relative isolate inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-2xl border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_30px_-12px_rgba(0,0,0,0.5)] backdrop-blur-md transition hover:bg-white/15 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]"
      />
      {children}
    </button>
  );
}
