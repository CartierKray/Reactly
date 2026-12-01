"use client";

import { ToastStack, useToasts } from "@/components/bibliotheek/toast-stack";

const VOORBEELDEN = [
  { title: "Opgeslagen", description: "Je wijzigingen staan live.", type: "succes" as const },
  { title: "Nieuwe aanvraag", description: "Sanne vroeg een offerte aan voor een webshop.", type: "info" as const },
  { title: "Betaling mislukt", description: "Werk je betaalmethode bij.", type: "fout" as const },
];

export default function ToastStackDemo() {
  const { toasts, toast, dismiss } = useToasts();
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-4 overflow-hidden p-8 [transform:translateZ(0)]">
      <p className="text-sm text-neutral-600 dark:text-white/60">Klik een paar keer en ga met je muis over de stapel.</p>
      <button
        onClick={() => toast(VOORBEELDEN[Math.floor(Math.random() * VOORBEELDEN.length)])}
        className="h-11 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white dark:bg-white dark:text-neutral-950"
      >
        Toon een melding
      </button>
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
