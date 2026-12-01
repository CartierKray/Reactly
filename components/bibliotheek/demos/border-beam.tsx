import { Check } from "lucide-react";

import { BorderBeam } from "@/components/bibliotheek/border-beam";

export default function BorderBeamDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-neutral-950 p-8 text-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-white/50">Pro</p>
        <p className="mt-4 flex items-baseline gap-1">
          <span className="text-5xl font-semibold tracking-tight">€29</span>
          <span className="text-sm text-white/50">/maand</span>
        </p>
        <ul className="mt-6 space-y-3 text-sm text-white/75">
          {["Onbeperkt projecten", "Voorrang bij support", "Statistieken in realtime"].map((punt) => (
            <li key={punt} className="flex items-center gap-3">
              <Check className="size-4 text-fuchsia-400" />
              {punt}
            </li>
          ))}
        </ul>
        <button className="mt-8 h-11 w-full rounded-full bg-white text-sm font-medium text-neutral-950 transition hover:bg-white/90">Start nu</button>
        <BorderBeam size={80} duration={7} colorFrom="#ec4899" colorTo="#a855f7" />
        <BorderBeam size={80} duration={7} delay={-3.5} colorFrom="#22d3ee" colorTo="#3b82f6" />
      </div>
    </div>
  );
}
