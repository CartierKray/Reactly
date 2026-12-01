import { GradientText } from "@/components/bibliotheek/gradient-text";

export default function GradientTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center p-8 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-white/50">Websites die verkopen</p>
      <h3 className="mt-4 max-w-2xl text-5xl font-semibold tracking-tight text-neutral-950 md:text-7xl dark:text-white">
        Van idee naar <GradientText>omzet</GradientText>
      </h3>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">Een kleurverloop dat traag door de letters stroomt. Gewone tekst, gewoon selecteerbaar.</p>
    </div>
  );
}
