import { ImageTrail } from "@/components/bibliotheek/image-trail";

const TEGELS = [
  { naam: "Bakkerij", kleur: "from-amber-300 to-orange-600" },
  { naam: "Studio", kleur: "from-sky-300 to-indigo-600" },
  { naam: "Fitness", kleur: "from-pink-300 to-rose-600" },
  { naam: "Advies", kleur: "from-emerald-300 to-teal-600" },
  { naam: "Atelier", kleur: "from-violet-300 to-fuchsia-600" },
  { naam: "Vastgoed", kleur: "from-slate-300 to-slate-700" },
];

export default function ImageTrailDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <ImageTrail
        className="h-[22rem] w-full max-w-2xl cursor-crosshair rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950"
        items={TEGELS.map((t) => (
          <div key={t.naam} className={`flex size-full items-end bg-gradient-to-br p-3 text-xs font-semibold text-white ${t.kleur}`}>
            {t.naam}
          </div>
        ))}
      >
        <div className="grid size-full place-items-center text-center">
          <div>
            <p className="text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Ons werk</p>
            <p className="mt-2 text-sm text-neutral-500 dark:text-white/50">Beweeg je muis door dit vlak.</p>
          </div>
        </div>
      </ImageTrail>
    </div>
  );
}
