import { ScrambleText } from "@/components/bibliotheek/scramble-text";

export default function ScrambleTextDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-neutral-950 p-8 text-white shadow-[0_30px_80px_-30px_rgb(0_0_0/0.8)]">
        <p className="text-xs uppercase tracking-[0.3em] text-emerald-400/80">Systeem</p>
        <ScrambleText text="TOEGANG VERLEEND" duration={1400} className="mt-4 text-3xl font-semibold text-emerald-400 md:text-4xl" />
        <div className="mt-8 space-y-2 text-sm text-white/60">
          {["Beweeg over deze regels", "Ze ontcijferen zich opnieuw", "Elke keer anders"].map((t) => (
            <p key={t}>
              <span className="text-white/30">›</span> <ScrambleText text={t} trigger="hover" duration={700} className="font-mono" />
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
