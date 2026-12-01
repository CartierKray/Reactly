"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Newsletter Section
 *
 * Een aanmeldblok voor je nieuwsbrief: veld en knop in één pil, een korte
 * belofte en een nette bevestiging. Geef een async onSubscribe mee om je
 * eigen mailtool aan te roepen.
 */

export interface NewsletterSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  subtitle?: string;
  onSubscribe?: (email: string) => Promise<unknown> | void;
  color?: string;
}

export function NewsletterSection({ title, subtitle, onSubscribe, color = "#6366f1", className, ...props }: NewsletterSectionProps) {
  const [email, setEmail] = React.useState("");
  const [stand, setStand] = React.useState<"rust" | "bezig" | "klaar" | "fout">("rust");

  const verstuur = async (e: React.FormEvent) => {
    e.preventDefault();
    setStand("bezig");
    try {
      await onSubscribe?.(email);
      setStand("klaar");
    } catch {
      setStand("fout");
    }
  };

  return (
    <section className={cn("relative isolate overflow-hidden rounded-[2rem] border border-neutral-200 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div aria-hidden className="absolute -bottom-24 left-1/2 -z-10 h-56 w-[80%] -translate-x-1/2 rounded-full opacity-25 blur-3xl" style={{ background: color }} />
      <h2 className="mx-auto max-w-xl text-2xl font-semibold tracking-tight text-neutral-950 md:text-3xl dark:text-white">{title}</h2>
      {subtitle && <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">{subtitle}</p>}
      {stand === "klaar" ? (
        <p role="status" className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-700 dark:text-emerald-300">
          ✓ Je bent aangemeld. Check je mail om te bevestigen.
        </p>
      ) : (
        <form onSubmit={verstuur} className="mx-auto mt-7 flex max-w-md items-center gap-2 rounded-full border border-neutral-200 bg-white p-1.5 pl-5 focus-within:border-neutral-400 dark:border-white/15 dark:bg-neutral-900">
          <label className="sr-only" htmlFor="nieuwsbrief-email">
            E-mailadres
          </label>
          <input id="nieuwsbrief-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jij@bedrijf.nl" className="h-10 min-w-0 flex-1 bg-transparent text-sm text-neutral-950 outline-none placeholder:text-neutral-400 dark:text-white" />
          <button type="submit" disabled={stand === "bezig"} className="h-10 shrink-0 rounded-full px-5 text-sm font-semibold text-white transition-opacity disabled:opacity-60" style={{ background: color }}>
            {stand === "bezig" ? "Even…" : "Aanmelden"}
          </button>
        </form>
      )}
      {stand === "fout" && <p className="mt-3 text-xs text-red-600 dark:text-red-400">Dat lukte niet. Probeer het opnieuw.</p>}
      <p className="mt-4 text-xs text-neutral-400">Eén mail per maand. Afmelden kan altijd.</p>
    </section>
  );
}
