import { NeonButton } from "@/components/bibliotheek/neon-button";

export default function NeonButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-6 rounded-3xl bg-[#07070c] px-6 py-16">
        <NeonButton>Open</NeonButton>
        <NeonButton color="#f472b6">Nachtleven</NeonButton>
        <NeonButton color="#a3e635">Start</NeonButton>
      </div>
    </div>
  );
}
