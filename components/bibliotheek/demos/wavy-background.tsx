import { WavyBackground } from "@/components/bibliotheek/wavy-background";

export default function WavyBackgroundDemo() {
  return (
    <WavyBackground className="flex size-full min-h-[24rem] items-center justify-center bg-neutral-950 px-6" waveOpacity={0.55}>
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sky-300">Live sinds vandaag</p>
        <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">Laat je merk golven</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/65 md:text-base">Zachte lagen licht die traag over elkaar heen deinen, achter elke hero.</p>
      </div>
    </WavyBackground>
  );
}
