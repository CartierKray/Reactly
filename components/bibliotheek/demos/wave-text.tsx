import { WaveText } from "@/components/bibliotheek/wave-text";

export default function WaveTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-8 text-center">
      <WaveText text="Even geduld…" className="text-5xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white" />
      <button className="inline-flex h-11 items-center rounded-full bg-indigo-600 px-6 text-sm font-medium text-white">
        <WaveText text="Wordt geladen" stagger={50} />
      </button>
    </div>
  );
}
