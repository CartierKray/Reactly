"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Phone Input
 *
 * Een telefoonveld met landkeuze (vlag en landcode) dat het nummer netjes
 * opmaakt terwijl je typt, en een vinkje toont als het klopt. Nederland en
 * België staan bovenaan. Je krijgt het volledige nummer terug (+31612345678).
 */

export interface Land {
  code: string;
  naam: string;
  vlag: string;
  prefix: string;
  /** Aantal cijfers na de landcode. */
  lengte: number;
}

export const LANDEN: Land[] = [
  { code: "NL", naam: "Nederland", vlag: "🇳🇱", prefix: "+31", lengte: 9 },
  { code: "BE", naam: "België", vlag: "🇧🇪", prefix: "+32", lengte: 9 },
  { code: "DE", naam: "Duitsland", vlag: "🇩🇪", prefix: "+49", lengte: 11 },
  { code: "FR", naam: "Frankrijk", vlag: "🇫🇷", prefix: "+33", lengte: 9 },
  { code: "GB", naam: "Verenigd Koninkrijk", vlag: "🇬🇧", prefix: "+44", lengte: 10 },
  { code: "ES", naam: "Spanje", vlag: "🇪🇸", prefix: "+34", lengte: 9 },
];

export interface PhoneInputProps {
  label?: string;
  defaultCountry?: string;
  onChange?: (full: string, valid: boolean) => void;
  className?: string;
}

function opmaak(cijfers: string, land: Land) {
  if (land.code === "NL" && cijfers.startsWith("6")) return [cijfers.slice(0, 1), cijfers.slice(1, 5), cijfers.slice(5, 9)].filter(Boolean).join(" ");
  return cijfers.replace(/(\d{3})(?=\d)/g, "$1 ").trim();
}

export function PhoneInput({ label = "Telefoonnummer", defaultCountry = "NL", onChange, className }: PhoneInputProps) {
  const [land, setLand] = React.useState(() => LANDEN.find((l) => l.code === defaultCountry) ?? LANDEN[0]);
  const [cijfers, setCijfers] = React.useState("");
  const id = React.useId();
  const geldig = cijfers.length === land.lengte;

  const zet = (ruw: string, l = land) => {
    const c = ruw.replace(/\D/g, "").replace(/^0+/, "").slice(0, l.lengte);
    setCijfers(c);
    onChange?.(`${l.prefix}${c}`, c.length === l.lengte);
  };

  return (
    <div className={cn("w-full max-w-sm", className)}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
        {label}
      </label>
      <div className="flex h-11 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition focus-within:border-neutral-400 focus-within:ring-4 focus-within:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:focus-within:border-white/25 dark:focus-within:ring-white/5">
        <div className="relative flex items-center border-r border-neutral-200 dark:border-white/10">
          <span aria-hidden className="pointer-events-none flex items-center gap-1.5 pl-3 pr-7 text-sm text-neutral-800 dark:text-white/85">
            <span className="text-base">{land.vlag}</span>
            {land.prefix}
          </span>
          <svg viewBox="0 0 16 16" className="pointer-events-none absolute right-2 size-3.5 text-neutral-400" aria-hidden>
            <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <select
            aria-label="Land"
            value={land.code}
            onChange={(e) => {
              const l = LANDEN.find((x) => x.code === e.target.value) ?? LANDEN[0];
              setLand(l);
              zet(cijfers, l);
            }}
            className="absolute inset-0 cursor-pointer opacity-0"
          >
            {LANDEN.map((l) => (
              <option key={l.code} value={l.code}>
                {l.naam} ({l.prefix})
              </option>
            ))}
          </select>
        </div>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={opmaak(cijfers, land)}
          onChange={(e) => zet(e.target.value)}
          placeholder={land.code === "NL" ? "6 1234 5678" : "Nummer"}
          aria-invalid={cijfers.length > 0 && !geldig}
          className="min-w-0 flex-1 bg-transparent px-3 text-sm tabular-nums text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-white/35"
        />
        <span aria-hidden className={cn("grid w-10 place-items-center text-emerald-500 transition duration-300", geldig ? "scale-100 opacity-100" : "scale-50 opacity-0")}>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      </div>
      <p className="mt-1.5 text-xs text-neutral-500 dark:text-white/45">{geldig ? "Klopt, we bellen je op dit nummer." : `Nog ${land.lengte - cijfers.length} cijfers`}</p>
    </div>
  );
}
