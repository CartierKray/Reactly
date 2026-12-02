"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Feedback Widget
 *
 * Vijf gezichtjes van boos tot blij. Kies er een en er klapt een tekstvak
 * open voor toelichting; na versturen tekent een vinkje zich in een bedankje.
 * Geef onSubmit mee om de score en tekst op te slaan.
 */

export interface FeedbackWidgetProps {
  question?: string;
  onSubmit?: (feedback: { score: number; text: string }) => void;
  className?: string;
}

const NIVEAUS = [
  { label: "Slecht", boog: -3.2, kleur: "#ef4444" },
  { label: "Matig", boog: -1.5, kleur: "#f97316" },
  { label: "Neutraal", boog: 0, kleur: "#eab308" },
  { label: "Goed", boog: 1.6, kleur: "#84cc16" },
  { label: "Top", boog: 3.2, kleur: "#10b981" },
];

function Gezicht({ boog }: { boog: number }) {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="9" cy="10" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10" r="0.9" fill="currentColor" stroke="none" />
      <path d={`M8 15.5Q12 ${15.5 + boog} 16 15.5`} />
    </svg>
  );
}

export function FeedbackWidget({ question = "Hoe was je ervaring?", onSubmit, className }: FeedbackWidgetProps) {
  const [score, setScore] = React.useState<number | null>(null);
  const [tekst, setTekst] = React.useState("");
  const [klaar, setKlaar] = React.useState(false);
  const vraagId = `${React.useId()}-vraag`;
  const dicht = score === null;

  return (
    <div className={cn("w-full max-w-sm overflow-hidden rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)}>
      {klaar ? (
        <div className="flex flex-col items-center py-6 text-center motion-safe:animate-feedback-in" role="status">
          <span className="grid size-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" className="motion-safe:animate-feedback-check" />
            </svg>
          </span>
          <p className="mt-3 font-medium text-neutral-950 dark:text-white">Bedankt voor je feedback</p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-white/50">Daar gaan we mee aan de slag.</p>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (score === null) return;
            onSubmit?.({ score: score + 1, text: tekst.trim() });
            setKlaar(true);
          }}
        >
          <p id={vraagId} className="text-sm font-medium text-neutral-900 dark:text-white">
            {question}
          </p>
          <div role="radiogroup" aria-labelledby={vraagId} className="mt-4 flex justify-between gap-1.5">
            {NIVEAUS.map((n, i) => (
              <button
                key={n.label}
                type="button"
                role="radio"
                aria-checked={score === i}
                aria-label={n.label}
                onClick={() => setScore(i)}
                className={cn(
                  "grid size-12 place-items-center rounded-2xl transition duration-300 hover:-translate-y-0.5 hover:bg-neutral-100 dark:hover:bg-white/10",
                  score === i ? "scale-110" : score !== null ? "text-neutral-300 dark:text-white/20" : "text-neutral-400 dark:text-white/40",
                )}
                style={score === i ? { color: n.kleur, background: `${n.kleur}1a` } : undefined}
              >
                <Gezicht boog={n.boog} />
              </button>
            ))}
          </div>
          <div className={cn("grid transition-[grid-template-rows] duration-500 ease-out", dicht ? "grid-rows-[0fr]" : "grid-rows-[1fr]")} aria-hidden={dicht}>
            <div className="overflow-hidden">
              <textarea
                value={tekst}
                onChange={(e) => setTekst(e.target.value)}
                rows={3}
                tabIndex={dicht ? -1 : 0}
                placeholder="Vertel ons meer (optioneel)"
                className="mt-4 w-full resize-none rounded-xl border border-neutral-200 bg-white p-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/25"
              />
              <button
                type="submit"
                tabIndex={dicht ? -1 : 0}
                className="mt-3 h-10 w-full rounded-xl bg-neutral-950 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
              >
                Versturen
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
