import { TextRevealScroll } from "@/components/bibliotheek/text-reveal-scroll";

export default function TextRevealScrollDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white px-8 dark:border-white/10 dark:bg-neutral-950">
        <p className="pt-8 text-xs text-neutral-500 dark:text-white/50">Scroll in dit vak.</p>
        <div className="h-40" />
        <TextRevealScroll
          className="text-3xl font-semibold leading-snug tracking-tight text-neutral-950 md:text-4xl dark:text-white"
          text="Wij bouwen websites die niet alleen mooi zijn, maar elke maand meetbaar meer klanten opleveren. Zonder gedoe, met een vaste prijs."
        />
        <div className="h-56" />
      </div>
    </div>
  );
}
