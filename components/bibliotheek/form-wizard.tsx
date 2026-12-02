"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Form Wizard
 *
 * Een formulier in stappen met een voortgangsbalk en genummerde stappen
 * bovenaan. Volgende gaat pas als de stap klopt (geef per stap een
 * controle mee), stappen schuiven zacht in, en aan het eind krijg je alle
 * antwoorden via onComplete.
 */

export interface WizardStap {
  title: string;
  /** De velden; gebruik name-attributen, de waarden komen terug in onComplete. */
  content: React.ReactNode;
  /** Geeft een foutmelding terug als de stap nog niet klopt. */
  validate?: (data: Record<string, string>) => string | null;
}

export interface FormWizardProps {
  steps: WizardStap[];
  onComplete?: (data: Record<string, string>) => void;
  className?: string;
}

export function FormWizard({ steps, onComplete, className }: FormWizardProps) {
  const [stap, setStap] = React.useState(0);
  const [richting, setRichting] = React.useState(1);
  const [data, setData] = React.useState<Record<string, string>>({});
  const [fout, setFout] = React.useState<string | null>(null);
  const [klaar, setKlaar] = React.useState(false);
  const form = React.useRef<HTMLFormElement>(null);

  const verzamel = () => {
    const nieuw = { ...data };
    if (form.current) new FormData(form.current).forEach((v, k) => (nieuw[k] = String(v)));
    setData(nieuw);
    return nieuw;
  };

  const verder = (e: React.FormEvent) => {
    e.preventDefault();
    const alles = verzamel();
    const melding = steps[stap].validate?.(alles) ?? null;
    setFout(melding);
    if (melding) return;
    if (stap === steps.length - 1) {
      onComplete?.(alles);
      setKlaar(true);
      return;
    }
    setRichting(1);
    setStap((s) => s + 1);
  };

  if (klaar)
    return (
      <div role="status" className={cn("w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-8 text-center dark:border-white/10 dark:bg-neutral-950", className)}>
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="mt-4 text-lg font-semibold text-neutral-950 dark:text-white">Bedankt{data.naam ? `, ${data.naam.split(" ")[0]}` : ""}!</p>
        <p className="mt-1 text-sm text-neutral-500 dark:text-white/50">We nemen binnen één werkdag contact op.</p>
      </div>
    );

  return (
    <form ref={form} noValidate onSubmit={verder} className={cn("w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950", className)}>
      <ol className="flex items-center gap-2">
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-1 items-center gap-2">
            <span
              className={cn(
                "grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors duration-300",
                i < stap ? "bg-emerald-500 text-white" : i === stap ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "bg-neutral-100 text-neutral-500 dark:bg-white/10 dark:text-white/50",
              )}
              aria-current={i === stap ? "step" : undefined}
            >
              {i < stap ? "✓" : i + 1}
            </span>
            {i < steps.length - 1 && (
              <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-neutral-100 dark:bg-white/10">
                <span className="block h-full bg-emerald-500 transition-transform duration-500 origin-left" style={{ transform: `scaleX(${i < stap ? 1 : 0})` }} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="mt-6 text-xs font-medium uppercase tracking-wider text-neutral-500 dark:text-white/45">
        Stap {stap + 1} van {steps.length}
      </p>
      <h3 className="mt-1 text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">{steps[stap].title}</h3>
      {steps.map((s, i) => (
        <div key={s.title} hidden={i !== stap} className={cn("mt-5 space-y-4", i === stap && (richting > 0 ? "motion-safe:animate-wizard-next" : "motion-safe:animate-wizard-prev"))}>
          {s.content}
        </div>
      ))}
      {fout && (
        <p role="alert" className="mt-4 text-sm text-red-500">
          {fout}
        </p>
      )}
      <div className="mt-6 flex justify-between gap-3">
        <button
          type="button"
          disabled={stap === 0}
          onClick={() => {
            verzamel();
            setFout(null);
            setRichting(-1);
            setStap((s) => s - 1);
          }}
          className="h-11 rounded-xl px-4 text-sm font-medium text-neutral-600 transition hover:bg-neutral-100 disabled:invisible dark:text-white/60 dark:hover:bg-white/10"
        >
          Terug
        </button>
        <button type="submit" className="h-11 rounded-xl bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">
          {stap === steps.length - 1 ? "Versturen" : "Volgende"}
        </button>
      </div>
    </form>
  );
}
