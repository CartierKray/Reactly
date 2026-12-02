import { MorphingText } from "@/components/bibliotheek/morphing-text";

export default function MorphingTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 p-8">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">Wij bouwen</p>
      <MorphingText className="text-neutral-950 dark:text-white" texts={["Websites", "Webshops", "Campagnes", "Merken", "Groei"]} />
    </div>
  );
}
