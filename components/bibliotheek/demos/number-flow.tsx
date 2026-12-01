"use client";

import * as React from "react";

import { NumberFlow } from "@/components/bibliotheek/number-flow";

export default function NumberFlowDemo() {
  const [jaar, setJaar] = React.useState(false);
  const [bezoekers, setBezoekers] = React.useState(12480);
  React.useEffect(() => {
    const t = window.setInterval(() => setBezoekers((b) => b + Math.floor(Math.random() * 40)), 1800);
    return () => window.clearInterval(t);
  }, []);
  return (
    <div className="flex size-full items-center justify-center gap-6 p-8">
      <div className="w-72 rounded-3xl border border-neutral-200 bg-white p-7 dark:border-white/10 dark:bg-neutral-950">
        <div className="inline-flex rounded-full bg-neutral-100 p-1 text-xs font-medium dark:bg-white/10">
          {["Maand", "Jaar"].map((l, i) => (
            <button key={l} type="button" onClick={() => setJaar(i === 1)} className={`rounded-full px-3 py-1.5 ${jaar === (i === 1) ? "bg-white text-neutral-950 shadow dark:bg-white/20 dark:text-white" : "text-neutral-500"}`}>
              {l}
            </button>
          ))}
        </div>
        <p className="mt-6 text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
          <NumberFlow value={jaar ? 490 : 49} prefix="€ " />
        </p>
        <p className="mt-2 text-sm text-neutral-500 dark:text-white/50">per {jaar ? "jaar" : "maand"}</p>
      </div>
      <div className="hidden w-64 rounded-3xl border border-neutral-200 bg-white p-7 md:block dark:border-white/10 dark:bg-neutral-950">
        <p className="text-sm text-neutral-500 dark:text-white/50">Bezoekers vandaag</p>
        <p className="mt-3 text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">
          <NumberFlow value={bezoekers} />
        </p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          live
        </p>
      </div>
    </div>
  );
}
