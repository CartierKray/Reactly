import { StrokeText } from "@/components/bibliotheek/stroke-text";

export default function StrokeTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 p-8 text-center">
      <StrokeText className="text-6xl text-neutral-950 md:text-8xl dark:text-white">REACTLY</StrokeText>
      <StrokeText as="p" fillColor="#6366f1" className="text-4xl text-neutral-400 md:text-6xl dark:text-white/40">
        Bouw iets moois
      </StrokeText>
      <p className="mt-4 text-sm text-neutral-500 dark:text-white/45">Ga met je muis over de woorden.</p>
    </div>
  );
}
