import { BarsLoader, DotsLoader, OrbitLoader, Spinner } from "@/components/bibliotheek/loaders";

export default function LoadersDemo() {
  const vak = "flex h-28 w-32 flex-col items-center justify-center gap-4 rounded-2xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950";
  const naam = "text-xs text-neutral-500 dark:text-white/50";
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className={vak}>
          <Spinner />
          <span className={naam}>Spinner</span>
        </div>
        <div className={vak}>
          <DotsLoader />
          <span className={naam}>Dots</span>
        </div>
        <div className={vak}>
          <BarsLoader className="text-indigo-500 dark:text-indigo-400" />
          <span className={naam}>Bars</span>
        </div>
        <div className={vak}>
          <OrbitLoader className="text-emerald-500 dark:text-emerald-400" />
          <span className={naam}>Orbit</span>
        </div>
      </div>
      <button disabled className="inline-flex h-11 items-center gap-2.5 rounded-xl bg-neutral-950 px-5 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">
        <Spinner className="size-4 text-current dark:text-current" label="Opslaan" />
        Opslaan…
      </button>
    </div>
  );
}
