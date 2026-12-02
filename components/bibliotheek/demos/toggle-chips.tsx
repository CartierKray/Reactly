import { ToggleChips } from "@/components/bibliotheek/toggle-chips";

export default function ToggleChipsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <ToggleChips label="Branche" defaultValue={["Horeca", "Retail"]} options={["Horeca", "Retail", "Zakelijke dienstverlening", "Bouw", "Zorg", "Onderwijs", "Vastgoed", "Sport"]} />
    </div>
  );
}
