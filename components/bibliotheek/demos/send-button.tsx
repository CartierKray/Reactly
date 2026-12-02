import { SendButton } from "@/components/bibliotheek/send-button";

export default function SendButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950">
        <p className="text-sm font-semibold text-neutral-950 dark:text-white">Stuur ons een bericht</p>
        <div className="mt-3 h-20 rounded-xl border border-neutral-200 p-3 text-sm text-neutral-400 dark:border-white/10 dark:text-white/35">
          Hoi! Ik wil graag een offerte voor…
        </div>
        <SendButton className="mt-4 w-full" />
      </div>
    </div>
  );
}
