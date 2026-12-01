"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Number Flow
 *
 * Een getal waarvan elke cijferkolom soepel naar de nieuwe waarde rolt, als
 * een gokautomaat. Ideaal voor prijzen die wisselen (maand of jaar), tellers
 * en live statistieken. Opgemaakt in je eigen taal.
 */

export interface NumberFlowProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  value: number;
  /** Aantal decimalen. */
  decimals?: number;
  /** Taal voor de opmaak. */
  locale?: string;
  prefix?: string;
  suffix?: string;
}

const CIJFERS = "0123456789";

export function NumberFlow({ value, decimals = 0, locale = "nl-NL", prefix = "", suffix = "", className, ...props }: NumberFlowProps) {
  const tekst = new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
  const tekens = Array.from(tekst);
  return (
    <span aria-label={`${prefix}${tekst}${suffix}`} className={cn("inline-flex items-baseline tabular-nums", className)} {...props}>
      {prefix && <span aria-hidden>{prefix}</span>}
      {tekens.map((t, i) => {
        const cijfer = CIJFERS.indexOf(t);
        if (cijfer < 0) {
          return (
            <span key={`${tekens.length - i}-s`} aria-hidden>
              {t}
            </span>
          );
        }
        return (
          <span key={tekens.length - i} aria-hidden className="relative inline-block h-[1em] overflow-hidden leading-none" style={{ width: "0.62em" }}>
            <span
              className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] motion-reduce:transition-none"
              style={{ transform: `translateY(-${cijfer * 10}%)` }}
            >
              {Array.from(CIJFERS).map((c) => (
                <span key={c} className="block h-[1em] text-center leading-none">
                  {c}
                </span>
              ))}
            </span>
          </span>
        );
      })}
      {suffix && <span aria-hidden>{suffix}</span>}
    </span>
  );
}
