import { HoldButton } from "@/components/bibliotheek/hold-button";

export default function HoldButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-5 p-8">
      <HoldButton />
      <HoldButton tone="neutral" label="Houd vast om te publiceren" doneLabel="Gepubliceerd" duration={1100} />
    </div>
  );
}
