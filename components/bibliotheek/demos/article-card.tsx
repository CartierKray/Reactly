import { ArticleCard } from "@/components/bibliotheek/article-card";

export default function ArticleCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <ArticleCard
        href="#artikel"
        className="w-72"
        category="SEO"
        date="28 nov 2026"
        readingTime="6 min lezen"
        title="Zo kom je in 2027 op de eerste pagina van Google"
        excerpt="Zeven dingen die echt verschil maken, van snelheid tot interne links. Met voorbeelden uit onze eigen projecten."
        author="Daan Bakker"
        gradient="radial-gradient(circle at 25% 25%,#34d399,transparent 55%),radial-gradient(circle at 80% 80%,#0ea5e9,transparent 55%),#064e3b"
      />
      <ArticleCard
        href="#artikel-2"
        className="hidden w-72 md:flex"
        category="Webdesign"
        date="19 nov 2026"
        readingTime="4 min lezen"
        title="Waarom je homepage minder moet zeggen"
        excerpt="Bezoekers scannen. Wie alles tegelijk vertelt, vertelt niets. Zo kies je wat bovenaan hoort."
        author="Sanne de Vries"
      />
    </div>
  );
}
