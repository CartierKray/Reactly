import { Starfield } from "@/components/bibliotheek/starfield";

export default function StarfieldDemo() {
  return (
    <div className="flex size-full min-h-[24rem] items-center justify-center bg-white p-6 dark:bg-neutral-950">
      <Starfield className="flex size-full min-h-[22rem] items-center justify-center rounded-3xl px-6">
        <div className="pointer-events-none text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300">Ga met de muis erover</p>
          <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">Naar warpsnelheid</h3>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/60">Sterren die vanuit het midden op je af komen. Eén canvas, nul afhankelijkheden.</p>
        </div>
      </Starfield>
    </div>
  );
}
