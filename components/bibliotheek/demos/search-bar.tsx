import { SearchBar } from "@/components/bibliotheek/search-bar";

export default function SearchBarDemo() {
  return (
    <div className="flex size-full items-start justify-center p-8 pt-16">
      <SearchBar
        className="max-w-lg"
        placeholder="Zoek een dienst of vraag…"
        shortcut="⌘K"
        suggestions={["Website laten maken", "Webshop laten maken", "SEO-audit aanvragen", "Google Ads uitbesteden", "Logo en huisstijl", "AI-chatbot voor mijn site", "Onderhoud en hosting", "Website sneller maken"]}
      />
    </div>
  );
}
