import { GlitchText } from "@/components/bibliotheek/glitch-text";

export default function GlitchTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 bg-neutral-950 p-8 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-cyan-300">Systeemupdate</p>
      <GlitchText text="REBOOT 2026" className="text-6xl font-black tracking-tight text-white md:text-8xl" />
      <p className="max-w-sm text-sm text-white/55">Twee kleurlagen die af en toe even haperen.</p>
    </div>
  );
}
