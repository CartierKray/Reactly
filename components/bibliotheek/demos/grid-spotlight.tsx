import { GridSpotlight } from "@/components/bibliotheek/grid-spotlight";

export default function GridSpotlightDemo() {
  return (
    <GridSpotlight color="34 211 238" className="flex size-full min-h-[24rem] items-center justify-center bg-white dark:bg-neutral-950">
      <div className="px-6 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">Infrastructuur</p>
        <h3 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Ontworpen op het raster</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">
          Beweeg je muis over het vlak: het licht volgt je. Zonder muis dwaalt het vanzelf rond.
        </p>
      </div>
    </GridSpotlight>
  );
}
