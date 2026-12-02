"use client";

import * as React from "react";

import { Drawer } from "@/components/bibliotheek/drawer";

const REGELS = [
  { naam: "Lumen bureaulamp", prijs: 89 },
  { naam: "Noord vaas", prijs: 49 },
  { naam: "Linnen kussen", prijs: 35 },
];

export default function DrawerDemo() {
  const [open, setOpen] = React.useState(false);
  const totaal = REGELS.reduce((s, r) => s + r.prijs, 0);
  return (
    <div className="flex size-full items-center justify-center p-8">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-11 items-center gap-2 rounded-xl bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
      >
        Bekijk winkelmand
        <span className="rounded-full bg-white/15 px-1.5 text-xs tabular-nums dark:bg-neutral-950/10">{REGELS.length}</span>
      </button>
      <Drawer open={open} onOpenChange={setOpen} title="Je winkelmand" description="Sleep het hendeltje omlaag om te sluiten.">
        <ul className="divide-y divide-neutral-100 dark:divide-white/[0.06]">
          {REGELS.map((r) => (
            <li key={r.naam} className="flex items-center justify-between py-3 text-sm">
              <span className="text-neutral-700 dark:text-white/75">{r.naam}</span>
              <span className="tabular-nums text-neutral-950 dark:text-white">€ {r.prijs}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex items-center justify-between border-t border-neutral-200 pt-4 text-sm font-semibold text-neutral-950 dark:border-white/10 dark:text-white">
          Totaal <span className="tabular-nums">€ {totaal}</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-5 h-11 w-full rounded-xl bg-neutral-950 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
        >
          Afrekenen
        </button>
      </Drawer>
    </div>
  );
}
