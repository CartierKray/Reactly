import { ConfettiButton } from "@/components/bibliotheek/confetti-button";

export default function ConfettiButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8 text-center">
      <h3 className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">Je eerste klant is binnen!</h3>
      <p className="max-w-sm text-sm text-neutral-600 dark:text-white/60">Klik voor een feestje.</p>
      <ConfettiButton>Vier het</ConfettiButton>
    </div>
  );
}
