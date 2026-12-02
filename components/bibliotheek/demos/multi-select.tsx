import { MultiSelect } from "@/components/bibliotheek/multi-select";

export default function MultiSelectDemo() {
  return (
    <div className="flex size-full items-start justify-center p-8 pt-12">
      <MultiSelect
        label="Welke diensten wil je?"
        defaultValue={["Webdesign", "SEO"]}
        options={["Webdesign", "Webdevelopment", "SEO", "Google Ads", "Social ads", "Branding", "Webshop", "Conversie", "AI-automatisering"]}
      />
    </div>
  );
}
