"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Fill Button
 *
 * Een knop die zich vult vanaf de kant waar je muis binnenkomt, en ook zo
 * weer leegloopt. Subtiel, maar je voelt dat hij reageert.
 */

export interface FillButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Kleur van de vulling. */
  fill?: string;
}

export function FillButton({ fill = "#0a0a0a", className, children, ...props }: FillButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);
  const [vol, setVol] = React.useState(false);
  const zet = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--fx", `${e.clientX - r.left}px`);
    el.style.setProperty("--fy", `${e.clientY - r.top}px`);
  };

  return (
    <button
      ref={ref}
      type="button"
      onPointerEnter={(e) => {
        zet(e);
        setVol(true);
      }}
      onPointerLeave={(e) => {
        zet(e);
        setVol(false);
      }}
      className={cn(
        "relative isolate inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full border border-neutral-900/15 px-7 text-sm font-medium text-neutral-950 transition-colors duration-500 dark:border-white/20 dark:text-white",
        vol && "text-white dark:text-neutral-950",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className="absolute -z-10 size-0 rounded-full transition-[width,height] duration-500 ease-[cubic-bezier(.2,.75,.2,1)]"
        style={{ left: "var(--fx, 50%)", top: "var(--fy, 50%)", transform: "translate(-50%, -50%)", width: vol ? "260%" : 0, height: vol ? "520%" : 0, background: fill }}
      />
      {children}
    </button>
  );
}
