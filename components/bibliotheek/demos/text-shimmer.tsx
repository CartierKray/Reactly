import { Sparkles } from "lucide-react";

import { TextShimmer } from "@/components/bibliotheek/text-shimmer";

export default function TextShimmerDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-7 p-8 text-center">
      <TextShimmer as="h3" duration={3.2} className="text-4xl font-semibold tracking-tight md:text-6xl">
        Premium in elk detail
      </TextShimmer>
      <div className="inline-flex items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm shadow-sm dark:border-white/10 dark:bg-neutral-900">
        <Sparkles className="size-4 text-violet-500" />
        <TextShimmer duration={1.8}>Reactly AI denkt na over je vraag…</TextShimmer>
      </div>
    </div>
  );
}
