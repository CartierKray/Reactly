import { NotFoundSection } from "@/components/bibliotheek/not-found-section";

export default function NotFoundSectionDemo() {
  return (
    <div className="flex size-full items-center justify-center overflow-y-auto p-8">
      <NotFoundSection
        searchAction="#zoeken"
        links={[
          { label: "Home", href: "#home" },
          { label: "Diensten", href: "#diensten" },
          { label: "Prijzen", href: "#prijzen" },
          { label: "Contact", href: "#contact" },
        ]}
      />
    </div>
  );
}
