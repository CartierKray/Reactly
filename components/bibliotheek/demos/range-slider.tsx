"use client";

import * as React from "react";

import { RangeSlider } from "@/components/bibliotheek/range-slider";

const euro = (n: number) => `€ ${n.toLocaleString("nl-NL")}`;

export default function RangeSliderDemo() {
  const [budget, setBudget] = React.useState(2500);
  const [paginas, setPaginas] = React.useState(6);
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md space-y-8 rounded-3xl border border-neutral-200 bg-white p-8 dark:border-white/10 dark:bg-neutral-950">
        <div>
          <p className="text-sm font-semibold text-neutral-950 dark:text-white">Maandbudget voor ads</p>
          <RangeSlider label="Maandbudget" min={500} max={10000} step={250} value={budget} onValueChange={setBudget} format={euro} />
        </div>
        <div>
          <p className="text-sm font-semibold text-neutral-950 dark:text-white">Aantal pagina&apos;s</p>
          <RangeSlider label="Aantal pagina's" min={1} max={20} value={paginas} onValueChange={setPaginas} color="#10b981" />
        </div>
      </div>
    </div>
  );
}
