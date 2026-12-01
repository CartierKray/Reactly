import { Aurora } from "@/components/bibliotheek/aurora";

export default function AuroraDemo() {
  return (
    <Aurora
      colors={["#6366f1", "#8b5cf6", "#22d3ee", "#f472b6"]}
      className="flex size-full min-h-[24rem] items-center justify-center bg-white px-6 dark:bg-neutral-950"
    >
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white/60 px-3 py-1 text-[11px] font-medium text-neutral-700 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-white/80">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Nu live: versie 2.0
        </span>
        <h3 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white">Bouw in het licht</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 md:text-base dark:text-white/65">
          Een noorderlicht dat langzaam meebeweegt achter je hero. Zonder één regel JavaScript.
        </p>
      </div>
    </Aurora>
  );
}
