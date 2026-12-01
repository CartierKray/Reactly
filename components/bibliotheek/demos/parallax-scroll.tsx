import { ParallaxScroll } from "@/components/bibliotheek/parallax-scroll";

const KLEUREN = ["from-indigo-500 to-sky-400", "from-rose-500 to-orange-400", "from-emerald-500 to-teal-400", "from-violet-500 to-fuchsia-400", "from-amber-400 to-rose-500", "from-sky-500 to-indigo-600", "from-teal-500 to-emerald-300", "from-fuchsia-500 to-violet-600", "from-orange-400 to-amber-300"];

export default function ParallaxScrollDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-3xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950">
        <p className="mb-6 text-xs text-neutral-500 dark:text-white/50">Scroll in dit vak.</p>
        <ParallaxScroll
          strength={90}
          items={KLEUREN.map((k, i) => (
            <div key={k} className={`flex h-44 items-end rounded-2xl bg-gradient-to-br ${k} p-4 text-sm font-semibold text-white`}>
              Project {i + 1}
            </div>
          ))}
        />
        <div className="h-40" />
      </div>
    </div>
  );
}
