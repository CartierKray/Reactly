"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * OTP Input
 *
 * Vakjes voor een verificatiecode: springt vanzelf door, plakken van de hele
 * code werkt, Backspace gaat terug en de pijltjes bewegen. Roept onComplete
 * aan zodra alles is ingevuld. Werkt met de code-aanvulling van je telefoon.
 */

export interface OtpInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  length?: number;
  onChange?: (code: string) => void;
  onComplete?: (code: string) => void;
  /** Alleen cijfers (standaard) of ook letters. */
  numeric?: boolean;
}

export function OtpInput({ length = 6, onChange, onComplete, numeric = true, className, ...props }: OtpInputProps) {
  const [waarden, setWaarden] = React.useState<string[]>(() => Array(length).fill(""));
  const velden = React.useRef<(HTMLInputElement | null)[]>([]);

  const zet = (nieuw: string[]) => {
    setWaarden(nieuw);
    const code = nieuw.join("");
    onChange?.(code);
    if (nieuw.every(Boolean)) onComplete?.(code);
  };
  const geldig = (t: string) => (numeric ? t.replace(/\D/g, "") : t.replace(/[^a-z0-9]/gi, "").toUpperCase());

  const invoer = (i: number, ruw: string) => {
    const tekens = geldig(ruw);
    if (!tekens) return;
    const nieuw = [...waarden];
    Array.from(tekens)
      .slice(0, length - i)
      .forEach((t, j) => (nieuw[i + j] = t));
    zet(nieuw);
    velden.current[Math.min(length - 1, i + tekens.length)]?.focus();
  };

  return (
    <div className={cn("flex gap-2.5", className)} {...props}>
      {waarden.map((w, i) => (
        <input
          key={i}
          ref={(el) => {
            velden.current[i] = el;
          }}
          value={w}
          inputMode={numeric ? "numeric" : "text"}
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Teken ${i + 1} van ${length}`}
          maxLength={length}
          onChange={(e) => invoer(i, e.target.value)}
          onFocus={(e) => e.target.select()}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              e.preventDefault();
              const nieuw = [...waarden];
              if (nieuw[i]) nieuw[i] = "";
              else if (i > 0) {
                nieuw[i - 1] = "";
                velden.current[i - 1]?.focus();
              }
              zet(nieuw);
            }
            if (e.key === "ArrowLeft") velden.current[i - 1]?.focus();
            if (e.key === "ArrowRight") velden.current[i + 1]?.focus();
          }}
          className={cn(
            "size-12 rounded-xl border bg-white text-center text-xl font-semibold text-neutral-950 caret-indigo-500 outline-none transition-all duration-200 focus:-translate-y-0.5 focus:border-indigo-500 focus:shadow-[0_0_0_4px_rgba(99,102,241,0.15)] dark:bg-neutral-950 dark:text-white",
            w ? "border-neutral-400 dark:border-white/30" : "border-neutral-200 dark:border-white/10",
          )}
        />
      ))}
    </div>
  );
}
