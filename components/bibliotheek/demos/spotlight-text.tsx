import { SpotlightText } from "@/components/bibliotheek/spotlight-text";

export default function SpotlightTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center p-8 text-center">
      <SpotlightText text="Gezien worden." radius={180} className="text-6xl font-bold tracking-tight md:text-8xl" />
      <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">Beweeg je muis over de kop. Zonder muis zwerft het licht vanzelf.</p>
    </div>
  );
}
