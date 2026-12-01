import { Sparkles } from "lucide-react";

import { HaloButton } from "@/components/bibliotheek/halo-button";

export default function HaloButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 bg-neutral-950 p-8">
      <HaloButton>
        <Sparkles className="size-4 text-fuchsia-300" />
        Start je project
      </HaloButton>
      <p className="text-xs text-white/45">Beweeg erover voor de halo</p>
    </div>
  );
}
