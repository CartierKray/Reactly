import { RevealCard } from "@/components/bibliotheek/reveal-card";

export default function RevealCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <RevealCard
        className="h-80 w-full max-w-md"
        base={
          <div className="flex size-full flex-col justify-between border border-neutral-200 bg-white p-8 dark:border-white/10 dark:bg-neutral-950">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">Voor</p>
            <div>
              <p className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">Een site die niemand vindt</p>
              <p className="mt-2 text-sm text-neutral-500 dark:text-white/55">Ga met je muis over de kaart.</p>
            </div>
            <div className="flex gap-6 text-sm text-neutral-500 dark:text-white/50">
              <span>0,8% conversie</span>
              <span>4,1 s laadtijd</span>
            </div>
          </div>
        }
        reveal={
          <div className="flex size-full flex-col justify-between bg-gradient-to-br from-rose-500 via-fuchsia-600 to-indigo-600 p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/75">Na</p>
            <div>
              <p className="text-3xl font-semibold tracking-tight">Een site die verkoopt</p>
              <p className="mt-2 text-sm text-white/75">Snel, vindbaar en gebouwd om te converteren.</p>
            </div>
            <div className="flex gap-6 text-sm font-medium">
              <span>4,6% conversie</span>
              <span>0,9 s laadtijd</span>
            </div>
          </div>
        }
      />
    </div>
  );
}
