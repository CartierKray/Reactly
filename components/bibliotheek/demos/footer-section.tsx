import { FooterSection } from "@/components/bibliotheek/footer-section";

export default function FooterSectionDemo() {
  return (
    <div className="flex size-full items-end">
      <FooterSection
        className="w-full"
        brand="Reactly"
        tagline="Websites en marketing die meetbaar meer klanten opleveren."
        columns={[
          { title: "Diensten", links: [{ label: "Webdesign", href: "#1" }, { label: "SEO", href: "#2" }, { label: "Google Ads", href: "#3" }] },
          { title: "Bedrijf", links: [{ label: "Over ons", href: "#4" }, { label: "Werk", href: "#5" }, { label: "Contact", href: "#6" }] },
          { title: "Hulp", links: [{ label: "FAQ", href: "#7" }, { label: "Prijzen", href: "#8" }, { label: "Support", href: "#9" }] },
        ]}
        legal={[
          { label: "Privacy", href: "#p" },
          { label: "Voorwaarden", href: "#v" },
        ]}
        copyright="© 2026 Reactly"
      />
    </div>
  );
}
