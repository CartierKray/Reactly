import { InfiniteCards } from "@/components/bibliotheek/infinite-cards";

const ITEMS = [
  { quote: "Binnen drie weken live, en meteen de eerste aanvragen binnen.", name: "Sanne de Vries", title: "Studio Lumen" },
  { quote: "Eindelijk een bureau dat snapt dat het om resultaat gaat.", name: "Daan Bakker", title: "Fit & Co" },
  { quote: "Onze kosten per lead zijn gehalveerd sinds de nieuwe campagnes.", name: "Lotte Jansen", title: "Groen Advies" },
  { quote: "Strak design, razendsnel en precies wat we voor ogen hadden.", name: "Milan Visser", title: "Atelier Mar" },
  { quote: "Heldere afspraken, vaste prijs en altijd bereikbaar.", name: "Emma Smit", title: "Bakkerij Bos" },
];

export default function InfiniteCardsDemo() {
  return (
    <div className="flex size-full flex-col justify-center gap-4 overflow-hidden py-8">
      <InfiniteCards items={ITEMS} duration={45} />
      <InfiniteCards items={[...ITEMS].reverse()} direction="right" duration={50} />
    </div>
  );
}
