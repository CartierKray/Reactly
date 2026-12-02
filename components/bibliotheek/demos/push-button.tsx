import { PushButton } from "@/components/bibliotheek/push-button";

export default function PushButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-6 p-8">
      <PushButton>Opslaan</PushButton>
      <PushButton color="#059669">Bevestigen</PushButton>
      <PushButton color="#e11d48">Verwijderen</PushButton>
      <PushButton color="#171717">Verder</PushButton>
    </div>
  );
}
