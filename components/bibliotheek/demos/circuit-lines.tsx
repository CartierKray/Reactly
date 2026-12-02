import { CircuitLines } from "@/components/bibliotheek/circuit-lines";

export default function CircuitLinesDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <CircuitLines className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl bg-[#05080d]">
        <div className="rounded-2xl border border-cyan-400/20 bg-black/50 px-6 py-4 text-center backdrop-blur-sm">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">Koppelingen</p>
          <p className="mt-1 text-2xl font-semibold text-white">Alles praat met elkaar</p>
        </div>
      </CircuitLines>
    </div>
  );
}
