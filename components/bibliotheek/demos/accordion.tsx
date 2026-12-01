import { Accordion } from "@/components/bibliotheek/accordion";

export default function AccordionDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <Accordion
        className="w-full max-w-xl"
        defaultOpen={["tijd"]}
        items={[
          { id: "tijd", title: "Hoe snel staat mijn website online?", content: "Een one-pager staat vaak binnen twee weken live; een grotere site binnen drie tot zes weken, afhankelijk van de inhoud." },
          { id: "prijs", title: "Wat kost een website?", content: "Websites beginnen bij € 499. Je krijgt vooraf een vaste prijs, zonder verrassingen achteraf." },
          { id: "zelf", title: "Kan ik zelf teksten aanpassen?", content: "Ja. Vanaf het Groei-pakket krijg je een CMS waarin je alles zelf beheert, zonder code." },
          { id: "ai", title: "Wat doet de AI-chatbot?", content: "Hij beantwoordt vragen van bezoekers op basis van jouw content en zet leads direct in je mailbox." },
        ]}
      />
    </div>
  );
}
