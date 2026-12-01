import { ArrowRight } from "lucide-react";

import { RippleButton } from "@/components/bibliotheek/ripple-button";

export default function RippleButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
      <div className="flex flex-wrap justify-center gap-4">
        <RippleButton>
          Klik maar raak
          <ArrowRight className="size-4" />
        </RippleButton>
        <RippleButton className="bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white" rippleColor="rgb(255 255 255 / 0.5)">
          Ook in kleur
        </RippleButton>
      </div>
      <p className="text-xs text-neutral-500 dark:text-white/45">Klik ergens op een knop</p>
    </div>
  );
}
