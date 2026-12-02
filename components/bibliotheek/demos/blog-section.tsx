import { BlogSection } from "@/components/bibliotheek/blog-section";

export default function BlogSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <BlogSection
        className="max-w-4xl"
        allHref="#blog"
        posts={[
          {
            title: "Zo kom je in 2027 op de eerste pagina van Google",
            excerpt: "Zeven dingen die echt verschil maken, van snelheid tot interne links.",
            category: "SEO",
            date: "28 nov 2026",
            href: "#seo-2027",
            gradient: "radial-gradient(circle at 25% 25%,#34d399,transparent 55%),radial-gradient(circle at 80% 80%,#0ea5e9,transparent 55%),#064e3b",
          },
          { title: "Waarom je homepage minder moet zeggen", category: "Webdesign", date: "19 nov 2026", href: "#homepage", gradient: "linear-gradient(135deg,#a78bfa,#6366f1)" },
          { title: "Google Ads voor lokale bedrijven: zo begin je", category: "Ads", date: "11 nov 2026", href: "#ads", gradient: "linear-gradient(135deg,#fbbf24,#f97316)" },
          { title: "Vijf tekenen dat je webshop klanten kwijtraakt", category: "Conversie", date: "2 nov 2026", href: "#webshop", gradient: "linear-gradient(135deg,#f472b6,#e11d48)" },
        ]}
      />
    </div>
  );
}
