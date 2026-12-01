import { SplitButton } from "@/components/bibliotheek/split-button";

export default function SplitButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8 pb-40 text-center">
      <p className="max-w-sm text-sm text-neutral-600 dark:text-white/60">De hoofdactie, met alternatieven onder het pijltje.</p>
      <SplitButton label="Publiceren" options={[{ label: "Inplannen voor later" }, { label: "Opslaan als concept" }, { label: "Voorbeeld bekijken" }]} />
    </div>
  );
}
