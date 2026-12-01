import { PulseButton } from "@/components/bibliotheek/pulse-button";

export default function PulseButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-white/60">De knop die je bezoekers niet missen. Ringen die rustig uitdijen, zonder te knipperen.</p>
      <div className="flex flex-wrap items-center justify-center gap-10">
        <PulseButton>Plan een gratis gesprek</PulseButton>
        <PulseButton color="#6366f1">Probeer 14 dagen</PulseButton>
      </div>
    </div>
  );
}
