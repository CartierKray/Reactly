/**
 * lib/diensten.ts
 *
 * De verdieping per dienst voor de dienstenpagina: wat je krijgt, hoe we het
 * aanpakken, de belofte en waar de prijs begint. De basis (titel, uitleg,
 * icoon, tags) staat in lib/content.ts (SERVICES); de bedragen komen uit de
 * bestaande pakketten en uitbreidingen daar, excl. btw.
 */

export type DienstDetail = {
  /** Kleur als "r g b", gelijk aan de dienstkaarten op de homepage. */
  toon: string;
  /** Hoofdstuk op de pagina. */
  hoofdstuk: "bouwen" | "gevonden" | "groeien";
  belofte: string;
  levert: string[];
  stappen: [string, string][];
  /** "Vanaf"-bedrag in euro (excl. btw), of null voor maatwerk. */
  vanaf: number | null;
  /** Waar het bedrag vandaan komt, bv. het pakket. */
  prijsNoot: string;
};

export const HOOFDSTUKKEN = [
  { id: "bouwen", label: "Bouwen", titel: "Websites en webshops die verkopen" },
  { id: "gevonden", label: "Gevonden worden", titel: "Zichtbaar waar je klanten zoeken" },
  { id: "groeien", label: "Groeien", titel: "Een merk dat elke maand meer oplevert" },
] as const;

export const DIENST_DETAILS: Record<string, DienstDetail> = {
  webdesign: {
    toon: "99 102 241",
    hoofdstuk: "bouwen",
    belofte: "Een site die er niet alleen prachtig uitziet, maar bezoekers ook laat kiezen voor jou.",
    levert: ["UX-onderzoek en wireframes", "Design op maat in jouw huisstijl", "Mobile-first en toegankelijk", "Klikbaar prototype vooraf", "Een design system voor later", "Teksten die converteren"],
    stappen: [
      ["Ontdekken", "Doelen, doelgroep en concurrenten in kaart."],
      ["Ontwerpen", "Wireframes en design, samen aangescherpt."],
      ["Opleveren", "Een pixel-perfect ontwerp, klaar om te bouwen."],
    ],
    vanaf: 499,
    prijsNoot: "pakket Start",
  },
  development: {
    toon: "6 182 212",
    hoofdstuk: "bouwen",
    belofte: "Techniek die je niet ziet maar wel merkt: razendsnel, veilig en klaar om te groeien.",
    levert: ["Maatwerk in Next.js en React", "Gebouwd op snelheid en Core Web Vitals", "Een CMS dat je zelf beheert", "Koppelingen met je systemen", "Veilige hosting en back-ups", "Onderhoud en support"],
    stappen: [
      ["Plannen", "Architectuur, koppelingen en planning helder."],
      ["Bouwen", "In korte sprints, met een testomgeving voor jou."],
      ["Live", "Snel live, gemeten en daarna doorontwikkeld."],
    ],
    vanaf: 499,
    prijsNoot: "pakket Start",
  },
  ecommerce: {
    toon: "249 115 22",
    hoofdstuk: "bouwen",
    belofte: "Een webshop die elke stap naar de kassa makkelijker maakt, van productpagina tot betaling.",
    levert: ["Webshop op maat, Shopify of headless", "Snelle checkout met iDEAL", "Koppelingen met voorraad en verzending", "Productpagina's die verkopen", "Upsells en verlaten-winkelwagenflows", "Inzicht per product en kanaal"],
    stappen: [
      ["Analyseren", "Assortiment, klantreis en systemen in kaart."],
      ["Bouwen", "Shop, checkout en koppelingen, getest op elk toestel."],
      ["Verkopen", "Live, gemeten en wekelijks verbeterd."],
    ],
    vanaf: null,
    prijsNoot: "maatwerk",
  },
  seo: {
    toon: "16 185 129",
    hoofdstuk: "gevonden",
    belofte: "Gevonden worden door klanten die nu al naar jou zoeken, in Google en in AI-antwoorden.",
    levert: ["Zoekwoordenonderzoek en kansanalyse", "Technische SEO en snelheid", "Content die rankt en converteert", "Lokale SEO en Bedrijfsprofiel", "Linkbuilding met kwaliteit", "Maandelijkse rapportage"],
    stappen: [
      ["Kansen", "Waar zoeken je klanten, en wat laat je liggen?"],
      ["Optimaliseren", "Techniek, pagina's en content op orde."],
      ["Groeien", "Elke maand meer zichtbaarheid en verkeer."],
    ],
    vanaf: 795,
    prijsNoot: "SEO Sprint",
  },
  advertising: {
    toon: "245 158 11",
    hoofdstuk: "gevonden",
    belofte: "Campagnes die vanaf dag één leads opleveren, en elke euro die je uitgeeft meetbaar.",
    levert: ["Campagnestrategie en zoekwoorden", "Advertenties die opvallen", "Conversietracking tot op de euro", "Landingspagina's die converteren", "Wekelijks optimaliseren", "Heldere rapportages"],
    stappen: [
      ["Opzetten", "Doelen, tracking en campagnes goed ingericht."],
      ["Lanceren", "Live met sterke advertenties en landingspagina's."],
      ["Opschalen", "Wat werkt krijgt meer budget, de rest verdwijnt."],
    ],
    vanaf: 950,
    prijsNoot: "Ads Accelerator",
  },
  social: {
    toon: "236 72 153",
    hoofdstuk: "gevonden",
    belofte: "Content en advertenties die de scroll stoppen en volgers veranderen in klanten.",
    levert: ["Campagnes op Meta, TikTok en LinkedIn", "Creatives die opvallen", "Doelgroepen en retargeting", "Leadformulieren en funnels", "A/B-testen van advertenties", "Rapportage per kanaal"],
    stappen: [
      ["Strategie", "Doelgroep, kanalen en boodschap scherp."],
      ["Creëren", "Creatives en campagnes die bij je merk passen."],
      ["Optimaliseren", "Testen, leren en budget naar wat werkt."],
    ],
    vanaf: 950,
    prijsNoot: "Ads Accelerator",
  },
  branding: {
    toon: "217 70 239",
    hoofdstuk: "groeien",
    belofte: "Een identiteit die klopt tot in elk detail, en die vertrouwen wekt voordat je iets zegt.",
    levert: ["Merkstrategie en positionering", "Logo en beeldmerk", "Kleuren en typografie", "Tone of voice", "Een complete brand guide", "Templates voor social en print"],
    stappen: [
      ["Verkennen", "Wie ben je, voor wie, en wat maakt je anders?"],
      ["Vormgeven", "Logo, kleur en typografie in een paar richtingen."],
      ["Vastleggen", "Een brand guide waar iedereen mee verder kan."],
    ],
    vanaf: 395,
    prijsNoot: "logo en huisstijl",
  },
  conversie: {
    toon: "20 184 166",
    hoofdstuk: "groeien",
    belofte: "Meer omzet uit hetzelfde verkeer, met tests en data in plaats van onderbuikgevoel.",
    levert: ["Analyse van je funnel", "Heatmaps en sessie-opnames", "A/B-tests met heldere hypotheses", "GA4 en dashboards", "Verbeteringen per sprint", "Maandelijkse inzichten"],
    stappen: [
      ["Meten", "Tracking en dashboards die kloppen."],
      ["Testen", "Hypotheses, A/B-tests en snelle verbeteringen."],
      ["Verbeteren", "Elke maand een beter converterende site."],
    ],
    vanaf: null,
    prijsNoot: "maatwerk",
  },
  ai: {
    toon: "59 130 246",
    hoofdstuk: "groeien",
    belofte: "Slimmer groeien met AI die dag en nacht doorwerkt, met altijd een mens erachter.",
    levert: ["AI-chatbot, getraind op jouw site", "Leads automatisch opgevolgd", "Koppeling met je CRM", "Automatische offertes en mails", "AI-content op schaal", "Altijd een mens erachter"],
    stappen: [
      ["Kansen", "Waar kost handwerk je nu tijd en leads?"],
      ["Bouwen", "Chatbot en automatiseringen op jouw data."],
      ["Laten werken", "24/7 actief, gemeten en verbeterd."],
    ],
    vanaf: 349,
    prijsNoot: "AI-chatbot",
  },
};

/** Keuzes in de snelle aanvraag. */
export const BUDGETTEN = ["Tot € 1.000", "€ 1.000 – 2.500", "€ 2.500 – 5.000", "€ 5.000+", "Weet ik nog niet"];
export const STARTMOMENTEN = ["Zo snel mogelijk", "Binnen 3 maanden", "Ik oriënteer me"];
export const CONTACTVOORKEUREN = ["Bellen", "Mailen", "WhatsApp"];
