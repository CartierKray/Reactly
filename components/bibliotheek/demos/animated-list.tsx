import { Calendar, CreditCard, Mail, Star, UserPlus, type LucideIcon } from "lucide-react";

import { AnimatedList } from "@/components/bibliotheek/animated-list";

type Melding = { icon: LucideIcon; titel: string; tekst: string; tijd: string; kleur: string };

const MELDINGEN: Melding[] = [
  { icon: UserPlus, titel: "Nieuwe aanvraag", tekst: "Via het offerteformulier", tijd: "nu", kleur: "#6366f1" },
  { icon: CreditCard, titel: "Betaling ontvangen", tekst: "€ 1.250,00 · factuur 2026-118", tijd: "2 min", kleur: "#10b981" },
  { icon: Calendar, titel: "Afspraak ingepland", tekst: "Morgen om 10:00", tijd: "5 min", kleur: "#f59e0b" },
  { icon: Mail, titel: "Nieuwe abonnee", tekst: "Op je nieuwsbrief", tijd: "8 min", kleur: "#ec4899" },
  { icon: Star, titel: "Nieuwe review", tekst: "5 sterren op Google", tijd: "12 min", kleur: "#06b6d4" },
];

function MeldingKaart({ icon: Icon, titel, tekst, tijd, kleur }: Melding) {
  return (
    <figure className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white/90 p-3.5 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.35)] backdrop-blur dark:border-white/10 dark:bg-neutral-900/90">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: kleur }}>
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <figcaption className="flex items-center gap-1.5 text-sm font-semibold text-neutral-950 dark:text-white">
          {titel}
          <span className="text-xs font-normal text-neutral-400">· {tijd}</span>
        </figcaption>
        <p className="truncate text-xs text-neutral-500 dark:text-white/55">{tekst}</p>
      </div>
    </figure>
  );
}

export default function AnimatedListDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-hidden p-8 pt-10 [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]">
      <AnimatedList delay={1600} max={5} className="w-full max-w-sm">
        {MELDINGEN.map((m) => (
          <MeldingKaart key={m.titel} {...m} />
        ))}
      </AnimatedList>
    </div>
  );
}
