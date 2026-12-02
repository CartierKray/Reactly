import { RadioGroup } from "@/components/bibliotheek/radio-group";

export default function RadioGroupDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <RadioGroup
        name="bezorging"
        label="Bezorging"
        defaultValue="standaard"
        options={[
          { value: "standaard", label: "Standaard · gratis", description: "Binnen 2 tot 3 werkdagen in huis." },
          { value: "express", label: "Express · € 6,95", description: "Voor 22:00 besteld, morgen in huis." },
          { value: "afhalen", label: "Afhalen · gratis", description: "Ophalen in de winkel in Rotterdam." },
        ]}
      />
    </div>
  );
}
