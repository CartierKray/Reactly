import { TracingBeam } from "@/components/bibliotheek/tracing-beam";

const DELEN = [
  { kop: "1. Kennismaken", tekst: "We beginnen met een gesprek over je doelen, je klanten en wat er nu wel en niet werkt.", kleur: "from-sky-300 to-indigo-500" },
  { kop: "2. Ontwerp", tekst: "Binnen een week zie je de eerste schermen. Jij geeft feedback, wij schaven tot het klopt.", kleur: "from-violet-300 to-fuchsia-500" },
  { kop: "3. Bouw en lancering", tekst: "We bouwen snel en netjes, testen op elk scherm en zetten de site samen live.", kleur: "from-emerald-300 to-teal-500" },
];

export default function TracingBeamDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white px-6 py-8 dark:border-white/10 dark:bg-neutral-950">
        <TracingBeam>
          <div className="space-y-10 pb-40">
            {DELEN.map((d) => (
              <article key={d.kop}>
                <h3 className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{d.kop}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{d.tekst}</p>
                <div className={`mt-4 h-32 rounded-2xl bg-gradient-to-br ${d.kleur}`} />
              </article>
            ))}
          </div>
        </TracingBeam>
      </div>
    </div>
  );
}
