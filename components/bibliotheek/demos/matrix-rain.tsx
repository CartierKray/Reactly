import { MatrixRain } from "@/components/bibliotheek/matrix-rain";

export default function MatrixRainDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <MatrixRain className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl">
        <div className="rounded-2xl border border-emerald-400/20 bg-black/60 px-6 py-4 text-center backdrop-blur">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-emerald-400">Systeem online</p>
          <p className="mt-1 text-2xl font-semibold text-white">Welkom terug</p>
        </div>
      </MatrixRain>
    </div>
  );
}
