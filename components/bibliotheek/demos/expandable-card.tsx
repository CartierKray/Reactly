import { ExpandableCard } from "@/components/bibliotheek/expandable-card";

const CASES = [
  {
    titel: "Bakkerij Bos",
    sub: "Webshop met afhalen · Rotterdam",
    kleur: "from-amber-300 to-orange-600",
    tekst: "Van een verouderde site naar een webshop waar klanten 's avonds bestellen en 's ochtends ophalen. Online omzet verdubbelde in drie maanden.",
  },
  {
    titel: "Studio Lumen",
    sub: "Merk en website · Utrecht",
    kleur: "from-sky-300 to-indigo-600",
    tekst: "Een nieuw logo, een rustige huisstijl en een portfolio dat laadt in minder dan een seconde. Aanvragen stegen met 64%.",
  },
  {
    titel: "Fit & Co",
    sub: "Campagnes en landingspagina's · Den Haag",
    kleur: "from-pink-300 to-rose-600",
    tekst: "Social ads met drie landingspagina's per doelgroep. De kosten per lid daalden van € 38 naar € 14.",
  },
];

export default function ExpandableCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md space-y-3">
        {CASES.map((c) => (
          <ExpandableCard key={c.titel} title={c.titel} subtitle={c.sub} media={<div className={`size-full bg-gradient-to-br ${c.kleur}`} />}>
            {c.tekst}
          </ExpandableCard>
        ))}
      </div>
    </div>
  );
}
