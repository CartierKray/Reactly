import { SwipeButton } from "@/components/bibliotheek/swipe-button";

export default function SwipeButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950">
        <div className="flex items-baseline justify-between">
          <p className="text-sm text-neutral-500 dark:text-white/50">Te betalen</p>
          <p className="text-2xl font-semibold tabular-nums tracking-tight text-neutral-950 dark:text-white">€ 1.499</p>
        </div>
        <SwipeButton className="mt-5 max-w-none" label="Schuif om te betalen" doneLabel="Betaald" />
      </div>
    </div>
  );
}
