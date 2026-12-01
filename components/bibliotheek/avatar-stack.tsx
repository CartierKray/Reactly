import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Avatar Stack
 *
 * Avatars die overlappen en bij hover uit elkaar waaieren, met de naam als
 * tooltip en een "+12"-bolletje voor de rest. Voor social proof bij je CTA of
 * het team in een kaart. Puur CSS.
 */

export interface AvatarPersoon {
  name: string;
  /** Foto (url); zonder foto initialen op een kleur. */
  src?: string;
  color?: string;
}

export interface AvatarStackProps extends React.HTMLAttributes<HTMLDivElement> {
  people: AvatarPersoon[];
  /** Hoeveel avatars zichtbaar zijn; de rest wordt "+n". */
  max?: number;
  /** Doorsnede in px. */
  size?: number;
}

const KLEUREN = ["#6366f1", "#ec4899", "#f59e0b", "#10b981", "#0ea5e9", "#8b5cf6"];
const initialen = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export function AvatarStack({ people, max = 5, size = 44, className, ...props }: AvatarStackProps) {
  const zichtbaar = people.slice(0, max);
  const rest = people.length - zichtbaar.length;
  const stijl = { width: size, height: size, fontSize: size * 0.36 } as React.CSSProperties;

  return (
    <div className={cn("group/stack flex items-center", className)} {...props}>
      {zichtbaar.map((p, i) => (
        <div
          key={`${p.name}-${i}`}
          className="group/avatar relative -ml-3 transition-[margin] duration-500 ease-[cubic-bezier(.2,.75,.2,1)] first:ml-0 group-hover/stack:-ml-1 group-hover/stack:first:ml-0"
          style={{ zIndex: zichtbaar.length - i }}
        >
          <div
            className="grid place-items-center overflow-hidden rounded-full border-2 border-white font-semibold text-white shadow-sm transition-transform duration-300 group-hover/avatar:-translate-y-1 dark:border-neutral-950"
            style={{ ...stijl, background: p.src ? undefined : (p.color ?? KLEUREN[i % KLEUREN.length]) }}
          >
            {p.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.src} alt={p.name} className="size-full object-cover" />
            ) : (
              <span aria-label={p.name}>{initialen(p.name)}</span>
            )}
          </div>
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-neutral-950 px-2 py-1 text-[11px] font-medium text-white opacity-0 transition-all duration-200 group-hover/avatar:translate-y-0 group-hover/avatar:opacity-100 dark:bg-white dark:text-neutral-950">
            {p.name}
          </span>
        </div>
      ))}
      {rest > 0 && (
        <div
          className="relative -ml-3 grid place-items-center rounded-full border-2 border-white bg-neutral-100 font-semibold text-neutral-700 transition-[margin] duration-500 group-hover/stack:-ml-1 dark:border-neutral-950 dark:bg-neutral-800 dark:text-white/80"
          style={{ ...stijl, fontSize: size * 0.3 }}
        >
          +{rest}
        </div>
      )}
    </div>
  );
}
