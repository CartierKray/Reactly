"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Like Button
 *
 * Een hartje dat bij een klik opveert, met een ring en vonkjes eromheen en
 * een teller die omhoog rolt. Nog een klik haalt de like weer weg.
 */

export interface LikeButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  liked?: boolean;
  defaultLiked?: boolean;
  /** Aantal likes zonder die van jou. */
  count?: number;
  onChange?: (liked: boolean) => void;
}

export function LikeButton({ liked, defaultLiked = false, count = 0, onChange, className, ...props }: LikeButtonProps) {
  const [eigen, setEigen] = React.useState(defaultLiked);
  const [burst, setBurst] = React.useState(0);
  const aan = liked ?? eigen;
  const totaal = count + (aan ? 1 : 0);

  return (
    <button
      type="button"
      aria-pressed={aan}
      aria-label={aan ? "Vind ik niet meer leuk" : "Vind ik leuk"}
      onClick={() => {
        const v = !aan;
        if (liked === undefined) setEigen(v);
        if (v) setBurst((b) => b + 1);
        onChange?.(v);
      }}
      className={cn(
        "group inline-flex h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white pl-3 pr-4 text-sm font-semibold tabular-nums text-neutral-800 shadow-sm transition hover:border-neutral-300 active:scale-95 dark:border-white/10 dark:bg-neutral-900 dark:text-white/85 dark:hover:border-white/20",
        className,
      )}
      {...props}
    >
      <span className="relative grid size-6 place-items-center">
        {burst > 0 && aan && (
          <span key={burst} aria-hidden className="pointer-events-none absolute inset-0">
            <span className="absolute inset-0 rounded-full border-rose-500 motion-safe:animate-like-ring" />
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={i}
                className="absolute left-1/2 top-1/2 size-1.5 rounded-full opacity-0 motion-safe:animate-like-spark"
                style={{ background: i % 2 ? "#f43f5e" : "#fb923c", ["--hoek" as string]: `${i * 45}deg` }}
              />
            ))}
          </span>
        )}
        <svg
          key={`hart-${burst}`}
          viewBox="0 0 24 24"
          className={cn(
            "size-5 transition-colors duration-300",
            aan ? "fill-rose-500 text-rose-500" : "fill-transparent text-neutral-500 group-hover:text-rose-500 dark:text-white/55",
            aan && burst > 0 && "motion-safe:animate-like-pop",
          )}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4Z" />
        </svg>
      </span>
      <span className="relative inline-flex h-5 overflow-hidden">
        <span key={totaal} className="motion-safe:animate-like-count">
          {totaal.toLocaleString("nl-NL")}
        </span>
      </span>
    </button>
  );
}
