"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Theme Toggle
 *
 * Een schakelaar voor licht en donker waarin de zon met een draai verandert
 * in een maan: de stralen trekken in en een schaduw schuift over de bol.
 * Koppel onChange aan je eigen themalogica (bijvoorbeeld next-themes).
 */

export interface ThemeToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  dark?: boolean;
  defaultDark?: boolean;
  onChange?: (dark: boolean) => void;
}

export function ThemeToggle({ dark, defaultDark = false, onChange, className, ...props }: ThemeToggleProps) {
  const [eigen, setEigen] = React.useState(defaultDark);
  const aan = dark ?? eigen;
  const id = `maan-${React.useId().replace(/:/g, "")}`;
  const zacht = "transition-transform duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)]";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={aan}
      aria-label="Donkere modus"
      onClick={() => {
        if (dark === undefined) setEigen(!aan);
        onChange?.(!aan);
      }}
      className={cn(
        "grid size-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-sm transition-colors duration-500 hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800",
        className,
      )}
      {...props}
    >
      <svg viewBox="0 0 24 24" className={cn("size-5", zacht, aan ? "rotate-[40deg]" : "rotate-90")} aria-hidden>
        <mask id={id}>
          <rect width="24" height="24" fill="white" />
          <circle cx="24" cy="10" r="6" fill="black" className={zacht} style={{ transform: aan ? "translateX(-7px)" : "translateX(0)" }} />
        </mask>
        <circle cx="12" cy="12" r="9" fill="currentColor" mask={`url(#${id})`} className={cn("origin-center [transform-box:fill-box]", zacht)} style={{ transform: aan ? "scale(1)" : "scale(0.5)" }} />
        <g
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="origin-center transition-[opacity,transform] duration-500 [transform-box:view-box]"
          style={{ opacity: aan ? 0 : 1, transform: aan ? "scale(0.4) rotate(-30deg)" : "scale(1)" }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.5" x2="12" y2="3.5" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  );
}
