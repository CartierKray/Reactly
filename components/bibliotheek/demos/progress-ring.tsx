import { ProgressRing } from "@/components/bibliotheek/progress-ring";

export default function ProgressRingDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-8 p-8">
      <ProgressRing value={98} label="Prestaties" color="#10b981" />
      <ProgressRing value={100} label="SEO" color="#6366f1" />
      <ProgressRing value={92} label="Toegankelijk" color="#f59e0b" />
    </div>
  );
}
