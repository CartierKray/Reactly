import { Sparkles } from "@/components/bibliotheek/sparkles";

export default function SparklesDemo() {
  return (
    <div className="relative flex size-full min-h-[24rem] flex-col items-center overflow-hidden bg-neutral-950 pt-20">
      <Sparkles density={0.9} className="[mask-image:radial-gradient(70%_60%_at_50%_40%,#000,transparent)]" />
      <p className="relative text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-300">Lancering</p>
      <h3 className="relative mt-3 text-5xl font-semibold tracking-tight text-white md:text-6xl">Een nieuwe horizon</h3>
      {/* Een planeet met een lichtende rand */}
      <div className="absolute -bottom-[70%] left-1/2 h-[110%] w-[150%] -translate-x-1/2 rounded-[100%] border-t border-indigo-300/60 bg-neutral-950 shadow-[0_-30px_90px_-20px_rgb(129_140_248/0.7),inset_0_30px_60px_-30px_rgb(129_140_248/0.5)]" />
    </div>
  );
}
