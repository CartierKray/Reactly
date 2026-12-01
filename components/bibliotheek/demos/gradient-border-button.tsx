import { GradientBorderButton } from "@/components/bibliotheek/gradient-border-button";

export default function GradientBorderButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="max-w-sm text-sm text-neutral-600 dark:text-white/60">Een rand van kleurlicht die rondjes draait.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <GradientBorderButton>Start gratis</GradientBorderButton>
        <GradientBorderButton colors={["#22d3ee", "#a855f7", "#22d3ee"]}>Bekijk de demo</GradientBorderButton>
      </div>
    </div>
  );
}
