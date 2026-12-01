import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * components/site/bibliotheek/Podium.tsx
 *
 * Het vlak waarop een component staat: een stippenraster dat naar de randen
 * wegvalt, een zachte gloed in de kleur van het component bovenin en een
 * dunne lichtrand. Voor de kaarten in het overzicht en de grote preview.
 */

export const Podium = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { toon: string }>(function Podium(
  { toon, className, style, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn("relative isolate overflow-hidden bg-[#fbfbfc] dark:bg-[#0b0b0c]", className)}
      style={{ ["--tone" as string]: toon, ...style }}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgb(0_0_0/0.075)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_85%)] dark:bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-20%] -z-10 h-[85%] w-[80%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--tone)/0.16),transparent)] dark:bg-[radial-gradient(closest-side,rgb(var(--tone)/0.2),transparent)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/15" />
      {children}
    </div>
  );
});
