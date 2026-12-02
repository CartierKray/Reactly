import { CustomCursor } from "@/components/bibliotheek/custom-cursor";

const CASES = [
  { naam: "Bakkerij Bos", kleur: "from-amber-400 to-orange-600" },
  { naam: "Studio Lumen", kleur: "from-sky-400 to-indigo-600" },
  { naam: "Fit & Co", kleur: "from-pink-400 to-rose-600" },
];

export default function CustomCursorDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <CustomCursor className="w-full max-w-2xl rounded-3xl bg-neutral-950 p-6 text-white">
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold tracking-tight">Uitgelicht werk</p>
          <a href="#alles" className="text-sm text-white/60 underline-offset-4 hover:underline">
            Alles bekijken
          </a>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {CASES.map((c) => (
            <a key={c.naam} href={`#${c.naam}`} data-cursor="Bekijk" className={`flex h-40 items-end rounded-2xl bg-gradient-to-br p-4 text-sm font-semibold ${c.kleur}`}>
              {c.naam}
            </a>
          ))}
        </div>
      </CustomCursor>
    </div>
  );
}
