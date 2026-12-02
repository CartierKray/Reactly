"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Waitlist Section
 *
 * Een wachtlijstblok voor een lancering: label, grote kop, een e-mailveld
 * met knop op één regel, avatars met het aantal aanmeldingen en een
 * bedankje dat inschuift. Geef onJoin mee om het adres op te slaan.
 */

export interface WaitlistSectionProps extends React.HTMLAttributes<HTMLElement> {
  badge?: string;
  title?: string;
  text?: string;
  /** Aantal mensen dat al op de lijst staat. */
  count?: number;
  onJoin?: (email: string) => void | Promise<void>;
}

const TINTEN = ["#6366f1", "#f59e0b", "#10b981", "#ec4899", "#0ea5e9"];
const LETTERS = ["S", "D", "L", "M", "E"];

export function WaitlistSection({
  badge = "Binnenkort",
  title = "Wees de eerste die het ziet",
  text = "Laat je e-mail achter en krijg als eerste toegang, plus 20% korting bij de lancering.",
  count = 1240,
  onJoin,
  className,
  ...props
}: WaitlistSectionProps) {
  const [email, setEmail] = React.useState("");
  const [staat, setStaat] = React.useState<"open" | "bezig" | "klaar" | "fout">("open");
  const geldig = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const meld = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!geldig) {
      setStaat("fout");
      return;
    }
    setStaat("bezig");
    try {
      await onJoin?.(email);
      setStaat("klaar");
    } catch {
      setStaat("fout");
    }
  };

  return (
    <section className={cn("relative isolate w-full overflow-hidden rounded-[2rem] border border-neutral-200 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div aria-hidden className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgb(0_0_0/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.05)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] dark:[background-image:linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)]" />
      <div aria-hidden className="absolute -top-24 left-1/2 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />

      <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-white/75">
        <span className="relative flex size-1.5">
          <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-75 motion-safe:animate-ping" />
          <span className="relative size-1.5 rounded-full bg-emerald-500" />
        </span>
        {badge}
      </span>
      <h2 className="mx-auto mt-5 max-w-xl text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">{title}</h2>
      <p className="mx-auto mt-4 max-w-md leading-relaxed text-neutral-600 dark:text-white/60">{text}</p>

      {staat === "klaar" ? (
        <p role="status" className="mx-auto mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-700 motion-safe:animate-waitlist-in dark:text-emerald-300">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          Je staat op de lijst. We mailen je bij de lancering.
        </p>
      ) : (
        <form noValidate onSubmit={meld} className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row sm:rounded-2xl sm:border sm:border-neutral-200 sm:bg-white sm:p-1.5 sm:shadow-sm dark:sm:border-white/10 dark:sm:bg-neutral-900">
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (staat === "fout") setStaat("open");
            }}
            placeholder="jij@bedrijf.nl"
            aria-label="E-mailadres"
            aria-invalid={staat === "fout"}
            autoComplete="email"
            className="h-11 flex-1 rounded-xl border border-neutral-200 bg-white px-4 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 sm:border-0 sm:bg-transparent dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:placeholder:text-white/35 sm:dark:bg-transparent"
          />
          <button
            type="submit"
            disabled={staat === "bezig"}
            className="h-11 shrink-0 rounded-xl bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
          >
            {staat === "bezig" ? "Even geduld…" : "Zet me op de lijst"}
          </button>
        </form>
      )}
      {staat === "fout" && <p className="mt-2 text-xs text-red-500">Vul een geldig e-mailadres in.</p>}

      <div className="mt-8 flex items-center justify-center gap-3">
        <div className="flex -space-x-2">
          {LETTERS.map((l, i) => (
            <span key={l} className="grid size-8 place-items-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white dark:ring-neutral-950" style={{ background: TINTEN[i] }}>
              {l}
            </span>
          ))}
        </div>
        <p className="text-sm text-neutral-600 dark:text-white/60">
          <span className="font-semibold tabular-nums text-neutral-950 dark:text-white">{(count + (staat === "klaar" ? 1 : 0)).toLocaleString("nl-NL")}</span> mensen wachten al
        </p>
      </div>
    </section>
  );
}
