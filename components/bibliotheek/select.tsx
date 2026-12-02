"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Select
 *
 * Een eigen keuzelijst die er overal hetzelfde uitziet: soepel uitklappen,
 * een vinkje bij de keuze en een korte uitleg per optie. Volledig met het
 * toetsenbord te bedienen (pijltjes, Home, End, Enter, Escape en typen).
 */

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  className?: string;
}

export function Select({ options, value, defaultValue, onChange, label, placeholder = "Kies een optie", className }: SelectProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [actief, setActief] = React.useState(0);
  const wrap = React.useRef<HTMLDivElement>(null);
  const lijst = React.useRef<HTMLUListElement>(null);
  const id = React.useId();
  const gekozen = value ?? eigen;
  const huidige = options.find((o) => o.value === gekozen);
  const startIndex = Math.max(0, options.findIndex((o) => o.value === gekozen));

  React.useEffect(() => {
    if (!open) return;
    const weg = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", weg);
    return () => document.removeEventListener("pointerdown", weg);
  }, [open]);

  React.useEffect(() => {
    if (open) (lijst.current?.children[actief] as HTMLElement | undefined)?.scrollIntoView({ block: "nearest" });
  }, [open, actief]);

  const kies = (i: number) => {
    const o = options[i];
    if (!o) return;
    if (value === undefined) setEigen(o.value);
    onChange?.(o.value);
    setOpen(false);
  };

  const toets = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        setActief(startIndex);
        setOpen(true);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActief((a) => Math.min(options.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActief((a) => Math.max(0, a - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActief(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActief(options.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      kies(actief);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    } else if (e.key.length === 1) {
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i >= 0) setActief(i);
    }
  };

  return (
    <div ref={wrap} className={cn("relative w-full max-w-xs", className)}>
      {label && (
        <span id={`${id}-label`} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
          {label}
        </span>
      )}
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-lijst`}
        aria-labelledby={label ? `${id}-label` : undefined}
        aria-activedescendant={open ? `${id}-${actief}` : undefined}
        onClick={() => {
          setActief(startIndex);
          setOpen((o) => !o);
        }}
        onKeyDown={toets}
        className="flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 text-left text-sm text-neutral-900 shadow-sm outline-none transition focus-visible:border-neutral-400 focus-visible:ring-4 focus-visible:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:focus-visible:border-white/25 dark:focus-visible:ring-white/5"
      >
        <span className={cn("truncate", !huidige && "text-neutral-400 dark:text-white/40")}>{huidige?.label ?? placeholder}</span>
        <svg viewBox="0 0 16 16" className={cn("size-4 shrink-0 text-neutral-500 transition-transform duration-300 dark:text-white/50", open && "rotate-180")} aria-hidden>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul
        ref={lijst}
        id={`${id}-lijst`}
        role="listbox"
        aria-labelledby={label ? `${id}-label` : undefined}
        className={cn(
          "absolute inset-x-0 top-full z-30 mt-2 max-h-64 origin-top overflow-auto rounded-xl border border-neutral-200 bg-white p-1 shadow-xl shadow-neutral-900/10 transition duration-200 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/40",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        {options.map((o, i) => (
          <li
            key={o.value}
            id={`${id}-${i}`}
            role="option"
            aria-selected={o.value === gekozen}
            onPointerEnter={() => setActief(i)}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => kies(i)}
            className={cn("flex cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-2 text-sm", i === actief && "bg-neutral-100 dark:bg-white/10")}
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-neutral-900 dark:text-white">{o.label}</span>
              {o.description && <span className="block text-xs text-neutral-500 dark:text-white/50">{o.description}</span>}
            </span>
            <svg viewBox="0 0 16 16" className={cn("mt-0.5 size-4 shrink-0 text-neutral-900 dark:text-white", o.value !== gekozen && "opacity-0")} aria-hidden>
              <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
