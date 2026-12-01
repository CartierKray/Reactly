import { FillButton } from "@/components/bibliotheek/fill-button";

export default function FillButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="max-w-sm text-sm text-neutral-600 dark:text-white/60">Kom van links, rechts, boven of onder: de knop vult vanaf jouw kant.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <FillButton>Neem contact op</FillButton>
        <FillButton fill="#6366f1">Plan een gesprek</FillButton>
      </div>
    </div>
  );
}
