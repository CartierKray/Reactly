import { RippleBackground } from "@/components/bibliotheek/ripple-background";

export default function RippleBackgroundDemo() {
  return (
    <RippleBackground className="flex size-full min-h-[24rem] items-center justify-center bg-white dark:bg-neutral-950" maxSize={640}>
      <div className="flex flex-col items-center text-center">
        <span className="grid size-20 place-items-center rounded-3xl bg-neutral-950 text-2xl font-bold italic text-white shadow-2xl dark:bg-white dark:text-neutral-950">R</span>
        <h3 className="mt-6 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">Nu live in de App Store</h3>
        <p className="mt-3 text-sm text-neutral-600 dark:text-white/60">Ringen die als een sonar rustig uitdijen.</p>
      </div>
    </RippleBackground>
  );
}
