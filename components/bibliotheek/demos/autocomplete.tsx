import { Autocomplete } from "@/components/bibliotheek/autocomplete";

const STEDEN = ["Amsterdam", "Rotterdam", "Den Haag", "Utrecht", "Eindhoven", "Groningen", "Tilburg", "Almere", "Breda", "Nijmegen", "Arnhem", "Haarlem", "Enschede", "Amersfoort", "Zwolle", "Leiden", "Maastricht", "Dordrecht", "Delft", "Den Bosch"];

export default function AutocompleteDemo() {
  return (
    <div className="flex size-full items-start justify-center p-8 pt-14">
      <Autocomplete label="Vestiging" placeholder="Zoek een stad" options={STEDEN} />
    </div>
  );
}
