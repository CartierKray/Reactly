import { SparklesText } from "@/components/bibliotheek/sparkles-text";

export default function SparklesTextDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <h2 className="text-center text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white">
        Een site die <SparklesText>straalt</SparklesText>
      </h2>
    </div>
  );
}
