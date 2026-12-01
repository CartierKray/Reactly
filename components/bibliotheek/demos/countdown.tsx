"use client";

import * as React from "react";

import { Countdown } from "@/components/bibliotheek/countdown";

export default function CountdownDemo() {
  // Altijd een paar dagen vooruit, zodat het voorbeeld blijft aftellen.
  const [doel] = React.useState(() => Date.now() + ((3 * 24 + 7) * 60 + 42) * 60 * 1000 + 18 * 1000);
  return (
    <div className="flex size-full flex-col items-center justify-center p-8 text-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-red-500/10 px-3 py-1 text-[11px] font-semibold text-red-600 dark:text-red-400">
        <span className="size-1.5 animate-pulse rounded-full bg-red-500" />
        Black Friday-actie
      </span>
      <h3 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">De actie stopt over</h3>
      <Countdown target={doel} className="mt-7 w-full max-w-lg" />
      <button className="mt-7 h-11 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">Pak je korting</button>
    </div>
  );
}
