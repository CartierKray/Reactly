import { FlipCard } from "@/components/bibliotheek/flip-card";

export default function FlipCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-6 p-8">
      {[
        { naam: "Start", prijs: "€499", kleur: "from-sky-500 to-indigo-600", punten: ["One-pager op maat", "Contactformulier", "Basis-SEO"] },
        { naam: "Groei", prijs: "€1.249", kleur: "from-emerald-500 to-teal-600", punten: ["Tot 6 pagina's", "CMS en blog", "AI-teksten"] },
      ].map((p) => (
        <FlipCard
          key={p.naam}
          className="h-72 w-60"
          front={
            <div className={`flex size-full flex-col justify-between bg-gradient-to-br ${p.kleur} p-6 text-white`}>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">Pakket</p>
              <div>
                <p className="text-3xl font-semibold tracking-tight">{p.naam}</p>
                <p className="mt-1 text-sm text-white/75">Draai de kaart om</p>
              </div>
            </div>
          }
          back={
            <div className="flex size-full flex-col justify-between border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-900">
              <div>
                <p className="text-sm text-neutral-500 dark:text-white/55">{p.naam}</p>
                <p className="mt-1 text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">{p.prijs}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-neutral-700 dark:text-white/75">
                  {p.punten.map((t) => (
                    <li key={t}>✓ {t}</li>
                  ))}
                </ul>
              </div>
              <span className="grid h-10 place-items-center rounded-full bg-neutral-950 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">Kies {p.naam}</span>
            </div>
          }
        />
      ))}
    </div>
  );
}
