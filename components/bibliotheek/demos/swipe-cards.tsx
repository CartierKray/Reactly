import { SwipeCards } from "@/components/bibliotheek/swipe-cards";

const STIJLEN = [
  { naam: "Minimalistisch", tekst: "Veel wit, scherpe typografie en rust.", kleur: "from-neutral-200 to-neutral-400 text-neutral-950" },
  { naam: "Speels", tekst: "Kleur, vormen en een knipoog.", kleur: "from-pink-400 to-orange-400 text-white" },
  { naam: "Luxe", tekst: "Donker, goud en veel ademruimte.", kleur: "from-neutral-800 to-neutral-950 text-amber-200" },
  { naam: "Tech", tekst: "Rasters, gloed en precisie.", kleur: "from-indigo-500 to-sky-500 text-white" },
  { naam: "Natuurlijk", tekst: "Aardetinten en zachte vormen.", kleur: "from-emerald-500 to-lime-400 text-white" },
];

export default function SwipeCardsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <SwipeCards
        cards={STIJLEN.map((s) => (
          <div key={s.naam} className={`flex size-full flex-col justify-end bg-gradient-to-br p-6 ${s.kleur}`}>
            <p className="text-xs font-medium uppercase tracking-widest opacity-70">Welke stijl past bij jou?</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{s.naam}</p>
            <p className="mt-1 text-sm opacity-80">{s.tekst}</p>
          </div>
        ))}
      />
    </div>
  );
}
