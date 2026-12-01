import { DotPattern } from "@/components/bibliotheek/dot-pattern";

export default function DotPatternDemo() {
  return (
    <div className="relative flex size-full min-h-[24rem] items-center justify-center overflow-hidden bg-white px-6 dark:bg-neutral-950">
      <DotPattern gap={20} glow="rgba(99,102,241,0.35)" />
      <div className="relative text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white/70 px-3 py-1 text-[11px] font-medium text-neutral-700 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-white/80">
          <span className="size-1.5 rounded-full bg-indigo-500" />
          Ontwerp-systeem 3.0
        </span>
        <h3 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white">Rust in elk detail</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 md:text-base dark:text-white/60">
          Een fijn stippenraster dat naar de randen vervaagt: structuur zonder dat het schreeuwt.
        </p>
        <div className="mt-7 flex justify-center gap-3">
          <button className="h-10 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">Begin gratis</button>
          <button className="h-10 rounded-full border border-neutral-900/15 px-5 text-sm font-medium text-neutral-800 dark:border-white/15 dark:text-white/85">Bekijk demo</button>
        </div>
      </div>
    </div>
  );
}
