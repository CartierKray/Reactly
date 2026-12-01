import { Rocket } from "lucide-react";

import { Meteors } from "@/components/bibliotheek/meteors";

export default function MeteorsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-neutral-950 p-8 shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
        <div aria-hidden className="absolute -right-16 -top-20 size-56 rounded-full bg-sky-500/20 blur-3xl" />
        <span className="relative inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sky-300">
          <Rocket className="size-5" />
        </span>
        <h3 className="relative mt-6 text-2xl font-semibold tracking-tight text-white">Lancering om middernacht</h3>
        <p className="relative mt-3 text-sm leading-relaxed text-white/60">
          Een nieuwe collectie, live om 00:00. Zet een herinnering en wees er als eerste bij.
        </p>
        <button className="relative mt-7 inline-flex h-10 items-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition hover:bg-white/90">
          Zet een herinnering
        </button>
        <Meteors count={22} />
      </div>
    </div>
  );
}
