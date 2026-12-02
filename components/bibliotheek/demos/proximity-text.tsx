import { ProximityText } from "@/components/bibliotheek/proximity-text";

export default function ProximityTextDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <ProximityText
        text="Beweeg je muis over deze zin"
        accent="#6366f1"
        className="max-w-2xl text-center text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl dark:text-white"
      />
    </div>
  );
}
