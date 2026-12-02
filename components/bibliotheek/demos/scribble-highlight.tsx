import { ScribbleHighlight } from "@/components/bibliotheek/scribble-highlight";

export default function ScribbleHighlightDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <h2 className="max-w-xl text-center text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-5xl dark:text-white">
        Een website die <ScribbleHighlight>écht werkt</ScribbleHighlight>, voor een{" "}
        <ScribbleHighlight type="circle" color="#6366f1" delay={900}>
          vaste prijs
        </ScribbleHighlight>
        .
      </h2>
    </div>
  );
}
