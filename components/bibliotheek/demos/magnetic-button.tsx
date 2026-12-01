import { ArrowUpRight } from "lucide-react";

import { MagneticButton } from "@/components/bibliotheek/magnetic-button";

export default function MagneticButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-8 text-center">
      <h3 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Zullen we praten?</h3>
      <MagneticButton strength={0.4} className="h-14 px-9 text-base">
        Plan een gesprek
        <ArrowUpRight className="size-4" />
      </MagneticButton>
      <p className="text-xs text-neutral-500 dark:text-white/45">Kom met je muis in de buurt van de knop</p>
    </div>
  );
}
