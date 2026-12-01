import { LightBeams } from "@/components/bibliotheek/light-beams";

export default function LightBeamsDemo() {
  return (
    <LightBeams count={9} color="#22d3ee" className="flex size-full min-h-[24rem] items-center justify-center bg-white dark:bg-neutral-950">
      <div className="px-6 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">Platform</p>
        <h3 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white">Gebouwd om te schalen</h3>
        <div className="mt-6 flex justify-center gap-2">
          {["99,99% uptime", "Edge-netwerk", "Realtime data"].map((t) => (
            <span key={t} className="rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/75">
              {t}
            </span>
          ))}
        </div>
      </div>
    </LightBeams>
  );
}
