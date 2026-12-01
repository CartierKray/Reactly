import { GridPattern } from "@/components/bibliotheek/grid-pattern";

export default function GridPatternDemo() {
  return (
    <GridPattern className="flex size-full min-h-[24rem] items-center justify-center bg-white px-6 dark:bg-neutral-950">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white/80 px-3 py-1 text-[11px] font-medium text-neutral-700 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-white/80">
          <span className="size-1.5 rounded-full bg-indigo-500" />
          Nieuw platform
        </span>
        <h3 className="mt-5 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white">Gebouwd op structuur</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">Een raster waarin steeds andere vakjes zacht oplichten.</p>
      </div>
    </GridPattern>
  );
}
