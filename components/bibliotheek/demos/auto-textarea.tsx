import { AutoTextarea } from "@/components/bibliotheek/auto-textarea";

export default function AutoTextareaDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <AutoTextarea
        label="Vertel over je project"
        limit={160}
        placeholder="Wat wil je bereiken?"
        defaultValue="We willen een nieuwe website voor onze bakkerij, met online bestellen en afhalen in de winkel."
      />
    </div>
  );
}
