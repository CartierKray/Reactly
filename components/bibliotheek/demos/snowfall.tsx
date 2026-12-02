import { Snowfall } from "@/components/bibliotheek/snowfall";

export default function SnowfallDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <Snowfall className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl bg-gradient-to-b from-[#0b1220] to-[#1e293b]">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-sky-200/70">Winteractie</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-white md:text-5xl">25% korting</p>
          <p className="mt-2 text-sm text-white/55">Op elke nieuwe website, tot 31 december.</p>
        </div>
      </Snowfall>
    </div>
  );
}
