import { MovingStripes } from "@/components/bibliotheek/moving-stripes";

export default function MovingStripesDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-6">
      <MovingStripes className="grid h-64 w-full max-w-sm place-items-center rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="text-center">
          <p className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">Nieuwe site in aanbouw</p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-white/50">Live op 12 december</p>
        </div>
      </MovingStripes>
      <MovingStripes color="rgba(245,158,11,0.3)" gap={18} duration={0.9} className="hidden h-64 w-full max-w-xs place-items-center rounded-3xl bg-neutral-950 md:grid">
        <p className="rounded-full bg-amber-400 px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-neutral-950">Let op</p>
      </MovingStripes>
    </div>
  );
}
