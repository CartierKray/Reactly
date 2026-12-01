"use client";

import * as React from "react";

import { OtpInput } from "@/components/bibliotheek/otp-input";

export default function OtpInputDemo() {
  const [klaar, setKlaar] = React.useState(false);
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-8 text-center dark:border-white/10 dark:bg-neutral-950">
        <p className="text-lg font-semibold text-neutral-950 dark:text-white">Bevestig je e-mailadres</p>
        <p className="mt-1.5 text-sm text-neutral-500 dark:text-white/55">We stuurden een code van zes cijfers naar je mail.</p>
        <OtpInput className="mt-7 justify-center" onComplete={() => setKlaar(true)} onChange={() => setKlaar(false)} />
        <p className={`mt-5 text-sm font-medium ${klaar ? "text-emerald-600 dark:text-emerald-400" : "text-neutral-400"}`}>{klaar ? "Code compleet ✓" : "Tip: plak de hele code in één keer"}</p>
      </div>
    </div>
  );
}
