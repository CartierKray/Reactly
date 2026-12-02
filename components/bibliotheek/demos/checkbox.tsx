import { Checkbox } from "@/components/bibliotheek/checkbox";

export default function CheckboxDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-neutral-950">
        <p className="text-sm font-semibold text-neutral-950 dark:text-white">Livegang</p>
        <Checkbox label="Domeinnaam koppelen" description="DNS staat goed bij je provider." defaultChecked />
        <Checkbox label="Teksten aanleveren" description="Per pagina, in Word of Google Docs." defaultChecked />
        <Checkbox label="Laatste controle" description="Samen de site doorlopen op telefoon en laptop." />
      </div>
    </div>
  );
}
