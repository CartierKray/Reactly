import { SplitHoverText } from "@/components/bibliotheek/split-hover-text";

export default function SplitHoverTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 p-8">
      {["Diensten", "Ons werk", "Over ons", "Contact"].map((t, i) => (
        <a key={t} href={`#${i}`} className="text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
          <SplitHoverText text={t} color={["#6366f1", "#ec4899", "#f59e0b", "#10b981"][i]} />
        </a>
      ))}
    </div>
  );
}
