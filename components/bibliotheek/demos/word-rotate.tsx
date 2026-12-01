import { WordRotate } from "@/components/bibliotheek/word-rotate";

export default function WordRotateDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8 text-center">
      <h3 className="text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-6xl dark:text-white">
        Maak je website
        <br />
        <WordRotate
          words={["sneller", "slimmer", "mooier", "onvergetelijk"]}
          wordClassName="bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 bg-clip-text pb-1 text-transparent"
        />
      </h3>
    </div>
  );
}
