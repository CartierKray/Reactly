"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Tag Input
 *
 * Typ een woord en druk op Enter of een komma: het wordt een label dat zacht
 * inploft. Backspace in een leeg veld haalt het laatste label weg. Met een
 * maximum en zonder dubbele labels.
 */

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  onChange?: (tags: string[]) => void;
  label?: string;
  placeholder?: string;
  /** Maximaal aantal labels. */
  max?: number;
  className?: string;
}

export function TagInput({ value, defaultValue = [], onChange, label, placeholder = "Typ en druk op Enter", max = 8, className }: TagInputProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [tekst, setTekst] = React.useState("");
  const veld = React.useRef<HTMLInputElement>(null);
  const id = React.useId();
  const tags = value ?? eigen;
  const vol = tags.length >= max;

  const zet = (lijst: string[]) => {
    if (value === undefined) setEigen(lijst);
    onChange?.(lijst);
  };
  const voegToe = (ruw: string) => {
    const t = ruw.replace(/,/g, "").trim();
    setTekst("");
    if (!t || vol || tags.some((x) => x.toLowerCase() === t.toLowerCase())) return;
    zet([...tags, t]);
  };

  return (
    <div className={cn("w-full max-w-md", className)}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
          {label}
        </label>
      )}
      <div
        onClick={() => veld.current?.focus()}
        className="flex min-h-11 cursor-text flex-wrap items-center gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 shadow-sm transition focus-within:border-neutral-400 focus-within:ring-4 focus-within:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:focus-within:border-white/25 dark:focus-within:ring-white/5"
      >
        {tags.map((t) => (
          <span
            key={t}
            className="inline-flex h-7 items-center gap-1 rounded-lg bg-neutral-100 pl-2.5 pr-1 text-xs font-medium text-neutral-800 motion-safe:animate-tag-in dark:bg-white/10 dark:text-white/85"
          >
            {t}
            <button
              type="button"
              aria-label={`Verwijder ${t}`}
              onClick={(e) => {
                e.stopPropagation();
                zet(tags.filter((x) => x !== t));
              }}
              className="grid size-5 place-items-center rounded-md text-neutral-500 transition hover:bg-neutral-200 hover:text-neutral-900 dark:text-white/50 dark:hover:bg-white/15 dark:hover:text-white"
            >
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M3 3l6 6M9 3 3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </span>
        ))}
        <input
          ref={veld}
          id={id}
          value={tekst}
          onChange={(e) => (e.target.value.includes(",") ? voegToe(e.target.value) : setTekst(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              voegToe(tekst);
            } else if (e.key === "Backspace" && !tekst && tags.length) {
              zet(tags.slice(0, -1));
            }
          }}
          onBlur={() => tekst && voegToe(tekst)}
          placeholder={vol ? "Maximum bereikt" : placeholder}
          readOnly={vol}
          className="h-8 min-w-28 flex-1 bg-transparent px-1.5 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-white/35"
        />
      </div>
      <p className="mt-1.5 text-right text-xs tabular-nums text-neutral-500 dark:text-white/45">
        {tags.length}/{max}
      </p>
    </div>
  );
}
