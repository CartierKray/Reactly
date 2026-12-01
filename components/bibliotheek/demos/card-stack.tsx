import { CardStack } from "@/components/bibliotheek/card-stack";

const UPDATES = [
  { versie: "v2.4", titel: "Sneller dan ooit", tekst: "Pagina's laden nu tot twee keer zo snel dankzij slimmer cachen.", datum: "december" },
  { versie: "v2.3", titel: "Donkere modus", tekst: "Alles in het donker, met kleuren die elk contrast halen.", datum: "november" },
  { versie: "v2.2", titel: "AI-zoeken", tekst: "Vind elk antwoord in je kennisbank met één vraag.", datum: "oktober" },
  { versie: "v2.1", titel: "Teams", tekst: "Werk samen met rollen, rechten en gedeelde mappen.", datum: "september" },
];

export default function CardStackDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8 pt-14">
      <CardStack
        className="h-52 w-full max-w-sm"
        items={UPDATES.map((u) => (
          <div key={u.versie}>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-indigo-500/10 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">{u.versie}</span>
              <span className="text-xs text-neutral-400">{u.datum}</span>
            </div>
            <h3 className="mt-4 text-xl font-semibold tracking-tight text-neutral-950 dark:text-white">{u.titel}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{u.tekst}</p>
          </div>
        ))}
      />
    </div>
  );
}
