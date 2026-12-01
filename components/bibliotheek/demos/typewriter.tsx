import { Search } from "lucide-react";

import { Typewriter } from "@/components/bibliotheek/typewriter";

export default function TypewriterDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-5 p-8">
      <p className="text-sm font-medium text-neutral-500 dark:text-white/50">Vraag het aan Reactly AI</p>
      <div className="flex w-full max-w-lg items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-[0_20px_50px_-24px_rgb(0_0_0/0.35)] dark:border-white/10 dark:bg-neutral-900">
        <Search className="size-5 shrink-0 text-teal-500" />
        <Typewriter
          words={["Hoe krijg ik meer leads uit mijn website?", "Wat kost een webshop op maat?", "Kun je mijn site sneller maken?"]}
          className="text-base text-neutral-900 md:text-lg dark:text-white"
          cursorClassName="bg-teal-500"
        />
      </div>
    </div>
  );
}
