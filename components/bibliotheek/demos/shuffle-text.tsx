"use client";

import * as React from "react";

import { ShuffleText } from "@/components/bibliotheek/shuffle-text";

export default function ShuffleTextDemo() {
  const [sleutel, setSleutel] = React.useState(0);
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
      <ShuffleText key={sleutel} text="Alles op zijn plek" className="text-center text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white" />
      <button
        type="button"
        onClick={() => setSleutel((s) => s + 1)}
        className="h-9 rounded-full border border-neutral-200 px-4 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-white/15 dark:text-white/75 dark:hover:bg-white/5"
      >
        Opnieuw husselen
      </button>
    </div>
  );
}
