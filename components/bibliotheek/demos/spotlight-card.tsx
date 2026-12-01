import { Gauge, ShieldCheck, Sparkles } from "lucide-react";

import { SpotlightCard } from "@/components/bibliotheek/spotlight-card";

const KAARTEN = [
  { icon: Gauge, titel: "Razendsnel", tekst: "Pagina's die laden voordat je met je ogen knippert.", kleur: "99 102 241" },
  { icon: ShieldCheck, titel: "Veilig", tekst: "Beveiliging en privacy vanaf de eerste regel code.", kleur: "16 185 129" },
  { icon: Sparkles, titel: "Slim", tekst: "AI die meedenkt, van content tot klantcontact.", kleur: "236 72 153" },
];

export default function SpotlightCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6 md:p-10">
      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        {KAARTEN.map(({ icon: Icon, titel, tekst, kleur }) => (
          <SpotlightCard key={titel} color={kleur}>
            <span
              className="inline-flex size-10 items-center justify-center rounded-xl"
              style={{ background: `rgb(${kleur} / 0.12)`, color: `rgb(${kleur})` }}
            >
              <Icon className="size-5" />
            </span>
            <h3 className="mt-5 text-base font-semibold text-neutral-950 dark:text-white">{titel}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{tekst}</p>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
}
