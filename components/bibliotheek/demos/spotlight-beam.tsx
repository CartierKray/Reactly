import { SpotlightBeam } from "@/components/bibliotheek/spotlight-beam";

export default function SpotlightBeamDemo() {
  return (
    <div className="flex size-full min-h-[24rem] items-center justify-center bg-white p-6 dark:bg-neutral-950">
      <SpotlightBeam className="flex size-full min-h-[22rem] items-center justify-center rounded-3xl bg-neutral-950 px-6" intensity={0.22}>
        <div className="text-center">
          <h3 className="bg-gradient-to-b from-white to-white/50 bg-clip-text text-4xl font-semibold tracking-tight text-transparent md:text-6xl">
            Alle ogen
            <br />
            op jouw merk
          </h3>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/60">Een lichtbundel die van boven binnenzwaait.</p>
        </div>
      </SpotlightBeam>
    </div>
  );
}
