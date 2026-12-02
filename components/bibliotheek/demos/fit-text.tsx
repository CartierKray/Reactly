import { FitText } from "@/components/bibliotheek/fit-text";

export default function FitTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 p-8">
      <div className="w-full max-w-2xl resize-x overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950">
        <FitText className="font-bold tracking-tight text-neutral-950 dark:text-white">REACTLY</FitText>
        <FitText className="mt-2 font-medium text-neutral-400 dark:text-white/40">websites die verkopen</FitText>
      </div>
      <p className="text-xs text-neutral-500 dark:text-white/45">Sleep de rechteronderhoek van het vak om de breedte te veranderen.</p>
    </div>
  );
}
