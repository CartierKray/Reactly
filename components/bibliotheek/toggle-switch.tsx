"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Toggle Switch
 *
 * Een schakelaar met een knop die verend overschiet, een kleur die meeloopt
 * en optioneel iconen of tekst in de knop. Toegankelijk (role="switch"),
 * met of zonder eigen state.
 */

export interface ToggleSwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Toegankelijke naam als er geen zichtbaar label is. */
  label?: string;
  size?: "sm" | "md" | "lg";
  /** Kleur van de baan als hij aan staat. */
  color?: string;
  /** Inhoud van de knop: [uit, aan], bijvoorbeeld twee iconen. */
  icons?: [React.ReactNode, React.ReactNode];
}

const MAAT = {
  sm: { baan: "h-5 w-9", knop: "size-4", schuif: "translate-x-4" },
  md: { baan: "h-7 w-12", knop: "size-6", schuif: "translate-x-5" },
  lg: { baan: "h-9 w-16", knop: "size-8", schuif: "translate-x-7" },
};

export function ToggleSwitch({ checked, defaultChecked = false, onCheckedChange, label, size = "md", color = "#10b981", icons, className, disabled, ...props }: ToggleSwitchProps) {
  const [eigen, setEigen] = React.useState(defaultChecked);
  const aan = checked ?? eigen;
  const m = MAAT[size];

  return (
    <button
      type="button"
      role="switch"
      aria-checked={aan}
      aria-label={label}
      disabled={disabled}
      onClick={() => {
        if (checked === undefined) setEigen(!aan);
        onCheckedChange?.(!aan);
      }}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-neutral-950",
        aan ? "" : "bg-neutral-200 dark:bg-white/15",
        m.baan,
        className,
      )}
      style={aan ? { background: color, boxShadow: `0 0 0 1px ${color}33, 0 6px 18px -6px ${color}` } : undefined}
      {...props}
    >
      <span
        className={cn(
          "grid place-items-center rounded-full bg-white text-neutral-500 shadow-[0_2px_6px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] [&>svg]:size-[60%]",
          m.knop,
          aan ? m.schuif : "translate-x-0",
        )}
        style={aan ? { color } : undefined}
      >
        {icons ? icons[aan ? 1 : 0] : null}
      </span>
    </button>
  );
}
