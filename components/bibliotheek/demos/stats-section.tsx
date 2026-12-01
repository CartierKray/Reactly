import { StatsSection } from "@/components/bibliotheek/stats-section";

export default function StatsSectionDemo() {
  return (
    <div className="flex size-full items-center justify-center p-4">
      <StatsSection
        className="w-full"
        stats={[
          { value: "12.400", label: "Actieve gebruikers", note: "voorbeelddata" },
          { value: "98%", label: "Tevreden klanten", note: "laatste 12 maanden" },
          { value: "40+", label: "Integraties", note: "en groeiend" },
          { value: "24/7", label: "Bereikbaar", note: "chat en mail" },
        ]}
      />
    </div>
  );
}
