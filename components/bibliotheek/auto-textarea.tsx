"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Auto Textarea
 *
 * Een tekstvak dat meegroeit met wat je typt, met een teller en een ringetje
 * dat zich vult. Vlak voor de limiet kleurt het oranje, erover rood: je kunt
 * dus doortypen en ziet precies hoeveel te veel het is.
 */

export interface AutoTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  /** Aanbevolen maximum aantal tekens. */
  limit?: number;
  /** Minimale hoogte in regels. */
  minRows?: number;
}

export function AutoTextarea({ label, limit = 280, minRows = 3, className, id, value, defaultValue, onChange, ...props }: AutoTextareaProps) {
  const eigenId = React.useId();
  const veldId = id ?? eigenId;
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const [lengte, setLengte] = React.useState(String(value ?? defaultValue ?? "").length);

  const pas = React.useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  React.useEffect(() => {
    if (value !== undefined) setLengte(String(value).length);
    pas();
  }, [value, pas]);

  const rest = limit - lengte;
  const deel = Math.min(1, lengte / limit);
  const kleur = rest < 0 ? "#ef4444" : rest <= 20 ? "#f59e0b" : "currentColor";

  return (
    <div className={cn("w-full max-w-md", className)}>
      {label && (
        <label htmlFor={veldId} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
          {label}
        </label>
      )}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm transition focus-within:border-neutral-400 focus-within:ring-4 focus-within:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:focus-within:border-white/25 dark:focus-within:ring-white/5">
        <textarea
          ref={ref}
          id={veldId}
          rows={minRows}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            setLengte(e.target.value.length);
            pas();
            onChange?.(e);
          }}
          className="block max-h-72 w-full resize-none overflow-y-auto bg-transparent px-4 pt-3.5 text-sm leading-relaxed text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-white/35"
          {...props}
        />
        <div className="flex items-center justify-end gap-2 px-3 pb-2.5 pt-1">
          <span className={cn("text-xs tabular-nums", rest < 0 ? "text-red-500" : rest <= 20 ? "text-amber-500" : "text-neutral-400 dark:text-white/40")}>{rest}</span>
          <svg viewBox="0 0 20 20" className="size-5 -rotate-90 text-neutral-900 dark:text-white" aria-hidden>
            <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2.5" />
            <circle
              cx="10"
              cy="10"
              r="8"
              fill="none"
              stroke={kleur}
              strokeWidth="2.5"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - deel}
              className="transition-[stroke-dashoffset,stroke] duration-300"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
