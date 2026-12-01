import { AnimatedUnderline } from "@/components/bibliotheek/animated-underline";

export default function AnimatedUnderlineDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-10 p-8 text-center">
      <nav className="flex gap-8 text-lg font-medium text-neutral-950 dark:text-white">
        <AnimatedUnderline href="#diensten">Diensten</AnimatedUnderline>
        <AnimatedUnderline href="#werk" variant="center">Ons werk</AnimatedUnderline>
        <AnimatedUnderline href="#contact" color="#6366f1">
          Contact
        </AnimatedUnderline>
      </nav>
      <p className="max-w-md text-lg leading-relaxed text-neutral-600 dark:text-white/65">
        Een website die <AnimatedUnderline href="#snel" variant="highlight" className="text-neutral-950 dark:text-white">razendsnel laadt</AnimatedUnderline> en bezoekers laat kiezen voor jou.
      </p>
    </div>
  );
}
