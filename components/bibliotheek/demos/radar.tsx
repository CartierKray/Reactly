import { Radar } from "@/components/bibliotheek/radar";

export default function RadarDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="flex w-full max-w-2xl flex-col items-center gap-8 rounded-3xl bg-[#050b09] p-8 sm:flex-row sm:justify-center">
        <Radar size={240} />
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-400">Websitescan</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-white">5 kansen gevonden</p>
          <p className="mt-2 max-w-[15rem] text-sm leading-relaxed text-white/55">Snelheid, SEO en conversie: we laten precies zien waar winst zit.</p>
        </div>
      </div>
    </div>
  );
}
