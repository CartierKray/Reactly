import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Neon Button
 *
 * Een knop als een neonbord: dunne gloeiende rand en tekst die bij hover
 * oplicht en kort flikkert alsof de buis aanspringt. Voor donkere vlakken.
 * Puur CSS, ook als servercomponent.
 */

export interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  color?: string;
}

export function NeonButton({ color = "#22d3ee", className, children, style, ...props }: NeonButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex h-11 items-center justify-center rounded-xl border px-6 text-sm font-semibold uppercase tracking-[0.18em] transition-[box-shadow,background-color,color] duration-300 hover:motion-safe:animate-neon-flicker focus-visible:outline-none",
        className,
      )}
      style={{
        color,
        borderColor: color,
        textShadow: `0 0 8px ${color}99`,
        boxShadow: `0 0 10px ${color}55, inset 0 0 10px ${color}33`,
        ["--neon" as string]: color,
        ...style,
      }}
      {...props}
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" style={{ boxShadow: `0 0 24px 2px ${color}88, inset 0 0 18px ${color}55` }} />
      <span className="relative">{children}</span>
    </button>
  );
}
