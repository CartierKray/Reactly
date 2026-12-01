"use client";

import * as React from "react";

import { Stepper } from "@/components/bibliotheek/stepper";

const STAPPEN = ["Pakket", "Gegevens", "Betaling", "Klaar"];

export default function StepperDemo() {
  const [stap, setStap] = React.useState(1);
  return (
    <div className="flex size-full flex-col items-center justify-center gap-10 p-8">
      <Stepper className="max-w-xl" steps={STAPPEN} current={stap} onStepClick={setStap} />
      <div className="flex gap-3">
        <button onClick={() => setStap((s) => Math.max(0, s - 1))} className="h-10 rounded-full border border-neutral-200 px-5 text-sm font-medium text-neutral-800 dark:border-white/15 dark:text-white/85">
          Vorige
        </button>
        <button onClick={() => setStap((s) => Math.min(STAPPEN.length - 1, s + 1))} className="h-10 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">
          Volgende
        </button>
      </div>
    </div>
  );
}
