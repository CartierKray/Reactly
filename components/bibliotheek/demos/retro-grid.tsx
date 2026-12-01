import { RetroGrid } from "@/components/bibliotheek/retro-grid";

export default function RetroGridDemo() {
  return (
    <RetroGrid glow="#ec4899" className="flex size-full min-h-[24rem] items-start justify-center bg-white pt-16 dark:bg-neutral-950">
      <div className="px-6 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-pink-500">Nieuw · Retro collectie</p>
        <h3 className="mt-4 bg-gradient-to-b from-neutral-950 to-neutral-500 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl dark:from-white dark:to-pink-300">
          Terug naar de toekomst
        </h3>
      </div>
    </RetroGrid>
  );
}
