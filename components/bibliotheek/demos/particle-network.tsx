import { ParticleNetwork } from "@/components/bibliotheek/particle-network";

export default function ParticleNetworkDemo() {
  return (
    <div className="flex size-full min-h-[24rem] items-center justify-center bg-white p-6 dark:bg-neutral-950">
      <ParticleNetwork className="flex size-full min-h-[22rem] items-center justify-center rounded-3xl bg-neutral-950 px-6">
        <div className="pointer-events-none text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300">Beweeg je muis</p>
          <h3 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">Alles verbonden</h3>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/60">Een netwerk dat naar je cursor reikt.</p>
        </div>
      </ParticleNetwork>
    </div>
  );
}
