import { CtaSection } from "@/components/bibliotheek/cta-section";

export default function CtaSectionDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <CtaSection
        className="w-full max-w-4xl"
        title="Klaar voor een website die verkoopt?"
        subtitle="Plan een gratis adviesgesprek. Binnen 24 uur heb je een voorstel op maat."
        primary={{ label: "Plan een gesprek", href: "#gesprek" }}
        secondary={{ label: "Bekijk prijzen", href: "#prijzen" }}
      />
    </div>
  );
}
