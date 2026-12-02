import { ScrollStack } from "@/components/bibliotheek/scroll-stack";

const STAPPEN = [
  { titel: "Strategie", tekst: "We zoeken uit wat je klanten echt willen en waar de groei zit.", kleur: "from-sky-400 to-indigo-600" },
  { titel: "Ontwerp", tekst: "Een site die past bij je merk en meteen vertrouwen geeft.", kleur: "from-violet-400 to-fuchsia-600" },
  { titel: "Bouw", tekst: "Snel, veilig en getest op elk scherm.", kleur: "from-amber-400 to-orange-600" },
  { titel: "Groei", tekst: "SEO, ads en metingen die elke maand beter worden.", kleur: "from-emerald-400 to-teal-600" },
];

export default function ScrollStackDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white px-5 dark:border-white/10 dark:bg-neutral-950">
        <p className="py-8 text-center text-sm text-neutral-500 dark:text-white/50">Scroll in dit vak</p>
        <ScrollStack top={16} className="pb-24">
          {STAPPEN.map((s, i) => (
            <div key={s.titel} className={`flex h-56 flex-col justify-between rounded-3xl bg-gradient-to-br p-6 text-white shadow-xl ${s.kleur}`}>
              <span className="text-sm font-medium text-white/70">0{i + 1}</span>
              <div>
                <p className="text-2xl font-semibold tracking-tight">{s.titel}</p>
                <p className="mt-1 text-sm text-white/80">{s.tekst}</p>
              </div>
            </div>
          ))}
        </ScrollStack>
      </div>
    </div>
  );
}
