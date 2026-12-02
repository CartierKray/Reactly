import { ProfileCard } from "@/components/bibliotheek/profile-card";

export default function ProfileCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <ProfileCard
        name="Sanne de Vries"
        role="Design lead bij Reactly"
        location="Rotterdam"
        color="#8b5cf6"
        stats={[
          { label: "Projecten", value: "84" },
          { label: "Jaar", value: "9" },
          { label: "Score", value: "4,9" },
        ]}
        skills={["UI design", "Branding", "Figma", "Motion"]}
        actions={
          <>
            <button className="h-10 rounded-xl bg-neutral-950 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">Volgen</button>
            <button className="h-10 rounded-xl border border-neutral-200 text-sm font-medium text-neutral-900 transition hover:bg-neutral-50 dark:border-white/15 dark:text-white dark:hover:bg-white/5">Bericht</button>
          </>
        }
      />
    </div>
  );
}
