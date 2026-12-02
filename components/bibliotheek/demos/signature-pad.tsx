import { SignaturePad } from "@/components/bibliotheek/signature-pad";

export default function SignaturePadDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-neutral-950">
        <p className="text-sm font-semibold text-neutral-950 dark:text-white">Akkoord met de offerte</p>
        <p className="mt-1 text-xs text-neutral-500 dark:text-white/50">Website Groei · € 1.499 · Studio Lumen</p>
        <SignaturePad className="mt-4" />
      </div>
    </div>
  );
}
