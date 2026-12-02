import { SpotlightButton } from "@/components/bibliotheek/spotlight-button";

export default function SpotlightButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-5 p-8">
      <SpotlightButton>Plan een gesprek</SpotlightButton>
      <SpotlightButton color="#fcd34d">Bekijk de cases</SpotlightButton>
    </div>
  );
}
