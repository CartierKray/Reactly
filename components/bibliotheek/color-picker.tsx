"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Color Picker
 *
 * Kies een kleur uit een rij stalen, typ zelf een hexcode of open via het
 * regenboogstaaltje de kleurkiezer van het systeem. De voorvertoning
 * verkleurt soepel mee.
 */

export interface ColorPickerProps {
  colors?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (color: string) => void;
  label?: string;
  className?: string;
}

const STANDAARD = ["#0f172a", "#6366f1", "#0ea5e9", "#10b981", "#84cc16", "#f59e0b", "#f97316", "#ef4444", "#ec4899"];

export function ColorPicker({ colors = STANDAARD, value, defaultValue, onChange, label = "Merkkleur", className }: ColorPickerProps) {
  const [eigen, setEigen] = React.useState(defaultValue ?? colors[1] ?? "#6366f1");
  const kleur = value ?? eigen;
  const [hex, setHex] = React.useState(kleur.replace("#", ""));

  React.useEffect(() => setHex(kleur.replace("#", "")), [kleur]);

  const zet = (c: string) => {
    if (value === undefined) setEigen(c);
    onChange?.(c);
  };

  return (
    <div className={cn("w-full max-w-xs rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)}>
      <div className="flex items-center gap-3">
        <span className="size-11 rounded-2xl shadow-inner ring-1 ring-black/5 transition-colors duration-300 dark:ring-white/10" style={{ background: kleur }} />
        <div>
          <p className="text-sm font-medium text-neutral-900 dark:text-white">{label}</p>
          <p className="font-mono text-xs uppercase text-neutral-500 dark:text-white/50">{kleur}</p>
        </div>
      </div>

      <div role="radiogroup" aria-label={label} className="mt-5 grid grid-cols-5 gap-3">
        {colors.map((c) => {
          const aan = c.toLowerCase() === kleur.toLowerCase();
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={aan}
              aria-label={c}
              onClick={() => zet(c)}
              className={cn(
                "relative grid aspect-square place-items-center rounded-full transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neutral-900/15 dark:focus-visible:ring-white/20",
                aan && "scale-110",
              )}
              style={{ background: c }}
            >
              <span className={cn("absolute -inset-[3px] rounded-full border-2 transition-opacity", aan ? "opacity-100" : "opacity-0")} style={{ borderColor: c }} />
              <svg viewBox="0 0 16 16" className={cn("size-3.5 text-white transition-transform duration-300", aan ? "scale-100" : "scale-0")} aria-hidden>
                <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          );
        })}
        <label
          className="relative aspect-square cursor-pointer rounded-full transition-transform duration-200 hover:scale-110"
          style={{ background: "conic-gradient(#ef4444, #f59e0b, #84cc16, #10b981, #0ea5e9, #6366f1, #ec4899, #ef4444)" }}
          title="Eigen kleur"
        >
          <input type="color" value={kleur} onChange={(e) => zet(e.target.value)} aria-label="Eigen kleur" className="absolute inset-0 size-full cursor-pointer opacity-0" />
        </label>
      </div>

      <label className="mt-5 flex h-10 items-center gap-2 rounded-xl border border-neutral-200 px-3 transition focus-within:border-neutral-400 dark:border-white/10 dark:focus-within:border-white/25">
        <span className="text-sm text-neutral-400 dark:text-white/40">#</span>
        <input
          value={hex}
          onChange={(e) => {
            const v = e.target.value.replace(/[^0-9a-f]/gi, "").slice(0, 6);
            setHex(v);
            if (v.length === 6) zet(`#${v.toLowerCase()}`);
          }}
          aria-label="Hexcode"
          spellCheck={false}
          className="w-full bg-transparent font-mono text-sm uppercase text-neutral-900 outline-none dark:text-white"
        />
      </label>
    </div>
  );
}
