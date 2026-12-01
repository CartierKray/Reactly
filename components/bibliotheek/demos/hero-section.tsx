import { HeroSection } from "@/components/bibliotheek/hero-section";

export default function HeroSectionDemo() {
  return (
    <HeroSection
      className="size-full"
      badge="Nieuw: AI-chatbot voor je site"
      title="Websites die"
      highlight="klanten opleveren"
      subtitle="Ontwerp, development en marketing door één team. Razendsnel, vindbaar en gebouwd om te converteren."
      primary={{ label: "Start je project", href: "#start" }}
      secondary={{ label: "Bekijk ons werk", href: "#werk" }}
      proof="★★★★★ 4,8 uit 5 · Antwoord binnen 24 uur"
    />
  );
}
