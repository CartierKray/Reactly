import { BlurReveal } from "@/components/bibliotheek/blur-reveal";

export default function BlurRevealDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-5 p-8 text-center">
      <BlurReveal
        as="h3"
        text="Wij bouwen websites die voelen als magie."
        className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl dark:text-white"
      />
      <BlurReveal as="p" text="Elk woord op het juiste moment." delay={600} className="text-base text-neutral-500 dark:text-white/55" />
    </div>
  );
}
