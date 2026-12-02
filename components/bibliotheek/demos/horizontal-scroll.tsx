import { HorizontalScroll } from "@/components/bibliotheek/horizontal-scroll";

const KAARTEN = [
  { titel: "Strategie", kleur: "from-sky-400 to-indigo-600" },
  { titel: "Ontwerp", kleur: "from-violet-400 to-fuchsia-600" },
  { titel: "Bouw", kleur: "from-amber-400 to-orange-600" },
  { titel: "Content", kleur: "from-emerald-400 to-teal-600" },
  { titel: "Lancering", kleur: "from-pink-400 to-rose-600" },
  { titel: "Groei", kleur: "from-slate-500 to-slate-800" },
];

export default function HorizontalScrollDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="grid h-40 place-items-center text-sm text-neutral-500 dark:text-white/50">Scroll omlaag in dit vak</div>
        <HorizontalScroll>
          {KAARTEN.map((k, i) => (
            <div key={k.titel} className={`flex h-48 w-56 shrink-0 flex-col justify-between rounded-3xl bg-gradient-to-br p-5 text-white ${k.kleur}`}>
              <span className="text-sm font-medium text-white/70">0{i + 1}</span>
              <span className="text-2xl font-semibold tracking-tight">{k.titel}</span>
            </div>
          ))}
        </HorizontalScroll>
        <div className="grid h-56 place-items-center text-sm text-neutral-500 dark:text-white/50">Einde</div>
      </div>
    </div>
  );
}
