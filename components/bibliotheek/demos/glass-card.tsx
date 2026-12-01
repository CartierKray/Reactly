import { GlassCard } from "@/components/bibliotheek/glass-card";

export default function GlassCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="relative flex size-full min-h-[22rem] items-center justify-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_20%_20%,#6366f1,transparent_45%),radial-gradient(circle_at_85%_30%,#ec4899,transparent_40%),radial-gradient(circle_at_50%_90%,#f59e0b,transparent_45%),#0b0b12]">
        <GlassCard className="w-full max-w-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Saldo</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight">€ 24.180</p>
          <p className="mt-1 text-sm text-white/70">+12,4% deze maand</p>
          <div className="mt-6 flex gap-2">
            <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-neutral-950">Overmaken</span>
            <span className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium">Details</span>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
