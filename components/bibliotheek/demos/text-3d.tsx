import { Text3D } from "@/components/bibliotheek/text-3d";

export default function Text3DDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
      <Text3D text="REACTLY" className="h-40 w-full text-6xl text-indigo-400 md:text-8xl dark:text-indigo-200" sideColor="#312e81" />
      <p className="text-sm text-neutral-500 dark:text-white/45">Beweeg je muis over het woord.</p>
    </div>
  );
}
