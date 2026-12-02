import { Select } from "@/components/bibliotheek/select";

export default function SelectDemo() {
  return (
    <div className="flex size-full items-start justify-center p-8 pt-14">
      <Select
        label="Pakket"
        defaultValue="groei"
        options={[
          { value: "start", label: "Start", description: "Eén pagina, live in een week." },
          { value: "groei", label: "Groei", description: "Tot tien pagina's met blog en SEO." },
          { value: "pro", label: "Pro", description: "Maatwerk, koppelingen en een dashboard." },
          { value: "webshop", label: "Webshop", description: "Verkopen met iDEAL en voorraad." },
        ]}
      />
    </div>
  );
}
