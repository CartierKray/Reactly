import { Topography } from "@/components/bibliotheek/topography";

export default function TopographyDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <Topography className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-white/45">Expeditie 2027</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Nieuwe hoogtes</p>
        </div>
      </Topography>
    </div>
  );
}
