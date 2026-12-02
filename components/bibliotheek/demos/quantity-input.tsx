"use client";

import * as React from "react";

import { QuantityInput } from "@/components/bibliotheek/quantity-input";

export default function QuantityInputDemo() {
  const [aantal, setAantal] = React.useState(2);
  const prijs = 89;
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-950">
        <div className="flex items-center gap-3">
          <span className="size-12 rounded-xl bg-gradient-to-br from-amber-300 to-orange-500" />
          <div>
            <p className="text-sm font-medium text-neutral-900 dark:text-white">Lumen bureaulamp</p>
            <p className="mt-0.5 text-sm tabular-nums text-neutral-500 dark:text-white/50">€ {(aantal * prijs).toLocaleString("nl-NL")}</p>
          </div>
        </div>
        <QuantityInput value={aantal} onChange={setAantal} min={1} max={10} />
      </div>
    </div>
  );
}
