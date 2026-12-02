import { ProgressBar } from "@/components/bibliotheek/progress-bar";

export default function ProgressBarDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md space-y-6 rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950">
        <ProgressBar label="Ontwerp" value={100} color="#10b981" />
        <ProgressBar label="Bouw" value={64} striped />
        <ProgressBar label="Teksten" value={30} color="#f59e0b" />
        <ProgressBar label="Livegang voorbereiden" color="#64748b" size="sm" />
      </div>
    </div>
  );
}
