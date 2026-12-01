import { Zap } from "lucide-react";

import { HoverBorderCard } from "@/components/bibliotheek/hover-border-card";

export default function HoverBorderCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      {[
        { titel: "Razendsnel", tekst: "Pagina's laden in minder dan een seconde, ook op 4G.", kleur: "#8b5cf6" },
        { titel: "Altijd vindbaar", tekst: "Technische SEO zit standaard in elke site die we bouwen.", kleur: "#06b6d4" },
      ].map((k) => (
        <HoverBorderCard key={k.titel} color={k.kleur} className="w-72">
          <Zap className="size-6" style={{ color: k.kleur }} />
          <p className="mt-6 text-lg font-semibold text-neutral-950 dark:text-white">{k.titel}</p>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{k.tekst}</p>
          <p className="mt-6 text-xs text-neutral-400">Beweeg je muis langs de rand</p>
        </HoverBorderCard>
      ))}
    </div>
  );
}
