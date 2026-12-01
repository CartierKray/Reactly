import { ArrowUpRight, Sparkles } from "lucide-react";

import { TiltCard, TiltCardItem } from "@/components/bibliotheek/tilt-card";

export default function TiltCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <TiltCard maxTilt={12} className="w-72 rounded-3xl border border-white/10 bg-neutral-950 p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.75)]">
        <TiltCardItem
          depth={30}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl"
          style={{ background: "radial-gradient(120% 120% at 0% 0%, #f59e0b 0%, #ef4444 35%, #7c3aed 70%, #0f172a 100%)" }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgb(255_255_255/0.45),transparent_40%)]" />
          <div className="absolute -bottom-10 -left-6 size-36 rounded-full bg-black/25 blur-xl" />
          <div className="absolute bottom-5 right-5 size-16 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm" />
        </TiltCardItem>
        <TiltCardItem depth={70} className="absolute right-6 top-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-neutral-900 shadow-lg">
            <Sparkles className="size-3" />
            Nieuw
          </span>
        </TiltCardItem>
        <TiltCardItem depth={40} className="px-2 pt-5">
          <h3 className="text-lg font-semibold text-white">Zonsondergang No. 7</h3>
          <p className="mt-1 text-sm text-white/55">Generatieve kunst, gemaakt met code.</p>
        </TiltCardItem>
        <TiltCardItem depth={55} className="flex items-center justify-between px-2 pb-2 pt-5">
          <span className="text-sm font-semibold text-white">€ 240</span>
          <button className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-950">
            Bekijk
            <ArrowUpRight className="size-3.5" />
          </button>
        </TiltCardItem>
      </TiltCard>
    </div>
  );
}
