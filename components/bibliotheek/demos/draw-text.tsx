"use client";

import * as React from "react";

import { DrawText } from "@/components/bibliotheek/draw-text";

export default function DrawTextDemo() {
  const [sleutel, setSleutel] = React.useState(0);
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
      <DrawText key={sleutel} text="Reactly" className="max-w-md text-neutral-950 dark:text-white" />
      <button
        type="button"
        onClick={() => setSleutel((s) => s + 1)}
        className="h-9 rounded-full border border-neutral-200 px-4 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-white/15 dark:text-white/75 dark:hover:bg-white/5"
      >
        Opnieuw tekenen
      </button>
    </div>
  );
}
