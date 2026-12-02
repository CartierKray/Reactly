import { WaveLines } from "@/components/bibliotheek/wave-lines";

export default function WaveLinesDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <WaveLines className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl bg-[#07070d]">
        <div className="pointer-events-none text-center">
          <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Altijd in beweging</p>
          <p className="mt-2 text-sm text-white/50">Beweeg je muis over de golven.</p>
        </div>
      </WaveLines>
    </div>
  );
}
