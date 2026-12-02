import { Mail, MapPin, Phone } from "lucide-react";

import { ContactSection } from "@/components/bibliotheek/contact-section";

export default function ContactSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <ContactSection
        className="max-w-4xl"
        methods={[
          { label: "Mail", value: "hallo@jouwbedrijf.nl", href: "#mail", icon: <Mail /> },
          { label: "Bel", value: "010 123 45 67", href: "#bel", icon: <Phone /> },
          { label: "Bezoek", value: "Wijnhaven 12, Rotterdam", href: "#route", icon: <MapPin /> },
        ]}
      />
    </div>
  );
}
