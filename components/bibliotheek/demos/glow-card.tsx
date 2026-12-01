import { Check } from "lucide-react";

import { GlowCard } from "@/components/bibliotheek/glow-card";

export default function GlowCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <GlowCard className="w-full max-w-sm" contentClassName="p-8">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-neutral-950 dark:text-white">Groei</p>
          <span className="rounded-full bg-neutral-950 px-2.5 py-1 text-[11px] font-semibold text-white dark:bg-white dark:text-neutral-950">Meest gekozen</span>
        </div>
        <p className="mt-5 flex items-baseline gap-1.5">
          <span className="text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">€1.249</span>
          <span className="text-sm text-neutral-500 dark:text-white/50">eenmalig</span>
        </p>
        <ul className="mt-6 space-y-3 text-sm text-neutral-700 dark:text-white/75">
          {["Tot 6 pagina's", "CMS en blog", "AI-teksten inbegrepen"].map((t) => (
            <li key={t} className="flex items-center gap-3">
              <Check className="size-4 text-indigo-500" />
              {t}
            </li>
          ))}
        </ul>
        <button className="mt-8 h-11 w-full rounded-full bg-neutral-950 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">Kies Groei</button>
      </GlowCard>
    </div>
  );
}
