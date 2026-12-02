import { ChangelogSection } from "@/components/bibliotheek/changelog-section";

export default function ChangelogSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <ChangelogSection
        className="max-w-3xl"
        releases={[
          {
            version: "2.4",
            date: "2 december 2026",
            title: "Honderden componenten erbij",
            summary: "De bibliotheek groeit hard: nieuwe formulieren, interface-onderdelen en complete secties.",
            changes: [
              { type: "new", text: "Formulieren: select, autocomplete, kleurkiezer en meer." },
              { type: "improved", text: "Het overzicht laadt kaarten per 36 bij, zodat het snel blijft." },
              { type: "fixed", text: "Lichtstreep over de prijskaart verwijderd." },
            ],
          },
          {
            version: "2.3",
            date: "1 december 2026",
            title: "Ledendashboard",
            changes: [
              { type: "new", text: "All Access-leden kunnen inloggen, berichten sturen en favorieten bewaren." },
              { type: "improved", text: "Reviews in de stijl van een reviewplatform." },
            ],
          },
        ]}
      />
    </div>
  );
}
