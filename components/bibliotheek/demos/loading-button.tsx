"use client";

import { LoadingButton } from "@/components/bibliotheek/loading-button";

const wacht = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function LoadingButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8 text-center">
      <p className="max-w-sm text-sm text-neutral-600 dark:text-white/60">Klaar, bezig, gelukt: drie standen die in elkaar overlopen.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <LoadingButton onClick={() => wacht(1400)}>Opslaan</LoadingButton>
        <LoadingButton onClick={() => wacht(1200)} successText="Verstuurd">
          Verstuur offerte
        </LoadingButton>
      </div>
    </div>
  );
}
