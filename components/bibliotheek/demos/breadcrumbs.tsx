import { Breadcrumbs } from "@/components/bibliotheek/breadcrumbs";

export default function BreadcrumbsDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-start gap-8 p-8 pt-16">
      <Breadcrumbs
        items={[
          { label: "Home", href: "#" },
          { label: "Diensten", href: "#" },
          { label: "Webdesign" },
        ]}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "#" },
          { label: "Shop", href: "#" },
          { label: "Wonen", href: "#" },
          { label: "Verlichting", href: "#" },
          { label: "Bureaulampen", href: "#" },
          { label: "Lumen" },
        ]}
      />
    </div>
  );
}
