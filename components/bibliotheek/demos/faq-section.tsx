import { FaqSection } from "@/components/bibliotheek/faq-section";

export default function FaqSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <FaqSection
        className="max-w-4xl"
        intro="Staat je vraag er niet tussen? We reageren binnen één werkdag."
        action={
          <a href="#contact" className="inline-flex h-10 items-center rounded-xl bg-neutral-950 px-4 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">
            Stel je vraag
          </a>
        }
        items={[
          { question: "Wat kost een website?", answer: "Een complete site begint bij € 1.499. Je krijgt vooraf een vaste prijs, zonder verrassingen achteraf." },
          { question: "Hoe snel staat mijn site live?", answer: "Meestal binnen drie tot vier weken, afhankelijk van hoe snel de teksten en beelden binnen zijn." },
          { question: "Kan ik zelf teksten aanpassen?", answer: "Ja. Je krijgt een eenvoudig beheer en een korte uitleg, zodat je zelf pagina's en blogs bijwerkt." },
          { question: "Doen jullie ook onderhoud?", answer: "Zeker. Met een onderhoudsabonnement houden we de site snel, veilig en up-to-date." },
        ]}
      />
    </div>
  );
}
