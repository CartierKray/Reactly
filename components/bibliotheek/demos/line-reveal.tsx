import { LineReveal } from "@/components/bibliotheek/line-reveal";

export default function LineRevealDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <LineReveal
        as="h2"
        className="text-center text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-950 md:text-6xl dark:text-white"
        lines={["Websites die", "niet alleen mooi zijn,", "maar ook verkopen."]}
      />
    </div>
  );
}
