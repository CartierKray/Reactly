/**
 * lib/landing.ts
 *
 * De landingspagina's per dienst (/diensten/[slug]): de plek waar Google Ads,
 * Meta Ads en zoekverkeer op landen. Per dienst een eigen titel en
 * beschrijving voor Google, een H1 met het zoekwoord, een korte intro en
 * vragen voor de FAQ (ook als rich result). Bedragen en levertijden komen uit
 * dezelfde bron als de rest van de site (lib/content.ts en lib/diensten.ts);
 * pas ze daar aan.
 */

import type { Faq } from "@/lib/content";

export type DienstLanding = {
  /** Het adres: /diensten/[slug]. */
  slug: string;
  /** De dienst in SERVICES en DIENST_DETAILS. */
  dienst: string;
  /** <title> (zonder "| Reactly", dat komt van de template). */
  titel: string;
  /** Meta description, rond 150 tekens. */
  beschrijving: string;
  h1: string;
  intro: string;
  /** Welke pakketten we tonen: de websitepakketten of de marketingpakketten. */
  pakketten?: "web" | "marketing";
  faq: Faq[];
};

export const LANDINGEN: DienstLanding[] = [
  {
    slug: "webdesign",
    dienst: "webdesign",
    titel: "Webdesign laten maken vanaf € 499",
    beschrijving:
      "Een website laten maken die converteert: webdesign op maat, mobile-first en razendsnel. Vaste prijs vanaf € 499, vaak binnen 2 weken live. Gratis adviesgesprek.",
    h1: "Webdesign dat bezoekers klant maakt",
    intro: "Een website op maat die er prachtig uitziet én verkoopt. Mobile-first, razendsnel en ontworpen op wat jouw bezoekers echt doen. Vaste prijs, vaak binnen twee weken live.",
    pakketten: "web",
    faq: [
      { q: "Wat kost een website laten maken?", a: "Een website op maat begint bij € 499 (pakket Start, tot 5 pagina's). Groei, met tot 6 pagina's en een CMS, kost € 1.249 en Pro met een eigen design system € 2.495. Je krijgt vooraf een vaste prijs, excl. btw." },
      { q: "Hoe snel staat mijn website online?", a: "Een site tot 5 pagina's staat vaak binnen twee weken live, een Groei-site binnen drie weken en een Pro-site in vier tot zes weken." },
      { q: "Kan ik de teksten later zelf aanpassen?", a: "Ja. Vanaf het pakket Groei krijg je een CMS waarmee je pagina's, teksten en blogs zelf beheert, zonder code." },
      { q: "Is de website ook goed vindbaar in Google?", a: "Elke site krijgt basis-SEO mee: snelle laadtijden, nette techniek en de juiste titels en beschrijvingen. Voor meer zichtbaarheid is er de SEO Sprint." },
    ],
  },
  {
    slug: "webdevelopment",
    dienst: "development",
    titel: "Webdevelopment in Next.js: snelle websites op maat",
    beschrijving:
      "Maatwerk websites en web-apps in Next.js en React: razendsnel, veilig en SEO-proof, met een CMS dat je zelf beheert. Vanaf € 499. Vraag een gratis voorstel aan.",
    h1: "Websites en web-apps die razendsnel zijn",
    intro: "Maatwerk in Next.js en React, gebouwd op snelheid en Core Web Vitals. Veilig gehost, gekoppeld aan je systemen en klaar om met je mee te groeien.",
    pakketten: "web",
    faq: [
      { q: "Waarom bouwen jullie in Next.js?", a: "Next.js laadt pagina's razendsnel, scoort goed in Google en schaalt mee als je groeit. Het wordt gebruikt door veel grote merken en is klaar voor de toekomst." },
      { q: "Kunnen jullie koppelen met mijn systemen?", a: "Ja: CRM, boekhouding, betaalproviders of je eigen API. In het adviesgesprek bespreken we wat er nodig is." },
      { q: "Wie zorgt voor hosting en onderhoud?", a: "Wij, als je wilt: snelle hosting, updates, back-ups, beveiliging en kleine aanpassingen voor € 29 per maand." },
    ],
  },
  {
    slug: "seo",
    dienst: "seo",
    titel: "SEO-bureau: beter gevonden worden in Google",
    beschrijving:
      "Hoger in Google en zichtbaar in AI-antwoorden: technische SEO, content en lokale SEO. Start met de SEO Sprint van € 795. Gratis adviesgesprek, reactie binnen 24 uur.",
    h1: "Gevonden worden door klanten die al zoeken",
    intro: "Technische SEO, content en autoriteit, zodat jouw bedrijf bovenaan staat in Google en in AI-antwoorden, precies wanneer klanten naar je zoeken.",
    pakketten: "marketing",
    faq: [
      { q: "Wat zit er in de SEO Sprint?", a: "Een kansanalyse, on-page optimalisatie en een content-roadmap voor 90 dagen, voor € 795 (excl. btw)." },
      { q: "Hoe snel zie ik resultaat van SEO?", a: "Technische verbeteringen werken vaak binnen enkele weken door. Voor sterke posities op concurrerende zoekwoorden reken je op drie tot zes maanden." },
      { q: "Doen jullie ook lokale SEO?", a: "Ja. Met de lokale SEO-boost (€ 295) word je beter zichtbaar in Google Maps en lokaal zoeken in jouw regio." },
    ],
  },
  {
    slug: "google-ads",
    dienst: "advertising",
    titel: "Google Ads-bureau: leads vanaf dag één",
    beschrijving:
      "Google Ads (SEA) die renderen: campagnes met conversietracking, opgezet en wekelijks geoptimaliseerd. Ads Accelerator vanaf € 950. Plan een gratis adviesgesprek.",
    h1: "Google Ads die vanaf dag één leads opleveren",
    intro: "Campagnes op de zoekwoorden van jouw klanten, landingspagina's die converteren en tracking tot op de euro. Je ziet precies wat elke euro oplevert.",
    pakketten: "marketing",
    faq: [
      { q: "Wat kost het om Google Ads uit te besteden?", a: "De Ads Accelerator kost € 950 (excl. btw) voor de opzet en optimalisatie, met conversietracking. Je advertentiebudget betaal je rechtstreeks aan Google." },
      { q: "Hoeveel advertentiebudget heb ik nodig?", a: "Dat hangt af van je markt en je doelen. In het adviesgesprek rekenen we uit wat een lead mag kosten en welk budget daarbij past." },
      { q: "Meten jullie welke advertentie aanvragen oplevert?", a: "Altijd. We zetten conversietracking op voor formulieren, bellen en WhatsApp, zodat je per campagne ziet wat ze opleveren." },
    ],
  },
  {
    slug: "social-advertising",
    dienst: "social",
    titel: "Social advertising: Meta, TikTok en LinkedIn Ads",
    beschrijving:
      "Advertenties op Instagram, Facebook, TikTok en LinkedIn die de scroll stoppen en leads opleveren, met creatives, targeting en tracking. Vanaf € 950. Gratis advies.",
    h1: "Social ads die de scroll stoppen",
    intro: "Content en advertenties op Meta, TikTok en LinkedIn die opvallen in de feed, met retargeting en leadformulieren die volgers veranderen in klanten.",
    pakketten: "marketing",
    faq: [
      { q: "Op welke kanalen adverteren jullie?", a: "Meta (Instagram en Facebook), TikTok en LinkedIn. We kiezen de kanalen waar jouw doelgroep zit." },
      { q: "Maken jullie ook de content?", a: "Ja. Met de Content Engine (€ 680) krijg je een contentkalender, copy, visuals en distributie." },
      { q: "Hoe weet ik wat social ads opleveren?", a: "We meten elke aanvraag met de Meta Pixel en de Conversions API, zodat we sturen op leads in plaats van op likes." },
    ],
  },
  {
    slug: "branding",
    dienst: "branding",
    titel: "Branding en huisstijl laten maken",
    beschrijving:
      "Een merkidentiteit die klopt: positionering, logo, kleuren, typografie en tone of voice. Logo en huisstijl vanaf € 395. Gratis adviesgesprek, voorstel binnen 24 uur.",
    h1: "Een merk dat vertrouwen wekt voordat je iets zegt",
    intro: "Positionering, logo, kleuren, typografie en tone of voice die precies passen bij wie je bent, en die consequent terugkomen op je site, socials en drukwerk.",
    faq: [
      { q: "Wat kost een logo en huisstijl?", a: "Een logo en huisstijl beginnen bij € 395 (excl. btw): een logo, kleuren en typografie die bij je merk passen. Een complete brand guide is maatwerk." },
      { q: "Kan ik daarna ook een website laten maken?", a: "Zeker. Je nieuwe huisstijl komt dan meteen terug in je website, vanaf € 499." },
      { q: "Hoe verloopt een brandingtraject?", a: "We beginnen bij je strategie en positionering, ontwerpen daarna samen met jou en leveren alles op in een brand guide met templates." },
    ],
  },
  {
    slug: "webshop-laten-maken",
    dienst: "ecommerce",
    titel: "Webshop laten maken die verkoopt",
    beschrijving:
      "Een snelle webshop op maat, van productpagina tot checkout met iDEAL, gekoppeld aan voorraad en verzending. Shopify of headless. Vaste prijs vooraf, gratis advies.",
    h1: "Een webshop die elke stap naar de kassa makkelijker maakt",
    intro: "Productpagina's die verkopen, een snelle checkout met iDEAL en koppelingen met voorraad en verzending. Op Shopify of headless, gebouwd voor conversie.",
    faq: [
      { q: "Wat kost een webshop laten maken?", a: "Een webshop is maatwerk. Na het adviesgesprek krijg je binnen 24 uur een voorstel met een vaste prijs." },
      { q: "Kiezen jullie voor Shopify of headless?", a: "Dat hangt af van je assortiment en ambities. Shopify is snel en beheersbaar; headless geeft maximale vrijheid en snelheid. We adviseren eerlijk wat bij jou past." },
      { q: "Kunnen jullie mijn bestaande webshop overzetten?", a: "Ja. We verhuizen je producten en klanten en zorgen dat je posities in Google behouden blijven." },
    ],
  },
  {
    slug: "conversie-optimalisatie",
    dienst: "conversie",
    titel: "Conversie-optimalisatie (CRO) en analytics",
    beschrijving:
      "Meer omzet uit hetzelfde verkeer: funnelanalyse, heatmaps, A/B-tests en GA4-dashboards. CRO en analytics op maat, met data in plaats van onderbuikgevoel.",
    h1: "Meer omzet uit hetzelfde verkeer",
    intro: "We meten waar bezoekers afhaken, testen verbeteringen met heldere hypotheses en houden alleen wat werkt. Met GA4 en dashboards die je echt begrijpt.",
    faq: [
      { q: "Wat is conversie-optimalisatie?", a: "Stap voor stap meer bezoekers laten kiezen voor jou: we analyseren je funnel, testen verbeteringen en voeren door wat aantoonbaar werkt." },
      { q: "Welke tools gebruiken jullie?", a: "Onder meer Google Analytics 4, Google Tag Manager, heatmaps, sessie-opnames en A/B-tests, ingericht met cookietoestemming." },
      { q: "Wat kost CRO?", a: "CRO is maatwerk. Na het adviesgesprek krijg je binnen 24 uur een voorstel met een vaste prijs." },
    ],
  },
  {
    slug: "ai-automatisering",
    dienst: "ai",
    titel: "AI-chatbot en automatisering voor je website",
    beschrijving:
      "Een AI-chatbot getraind op jouw content, leadopvolging binnen een minuut en funnels gekoppeld aan je CRM. Vanaf € 349, dag en nacht aan het werk. Gratis advies.",
    h1: "AI die dag en nacht leads voor je binnenhaalt",
    intro: "Een AI-chatbot getraind op jouw website, elke aanvraag binnen een minuut opgevolgd en funnels gekoppeld aan je CRM, met altijd een mens erachter.",
    faq: [
      { q: "Wat kost een AI-chatbot?", a: "Een AI-chatbot kost € 349 eenmalig plus € 29 per maand (excl. btw)." },
      { q: "Is de chatbot getraind op mijn bedrijf?", a: "Ja. Hij leert van je website en content, beantwoordt vragen dag en nacht en legt leads direct vast." },
      { q: "Wat doet AI-leadopvolging?", a: "Elke aanvraag krijgt binnen een minuut een persoonlijke reactie in je eigen stijl, voor € 399 eenmalig plus € 19 per maand." },
    ],
  },
];

export const vindLanding = (slug: string) => LANDINGEN.find((l) => l.slug === slug);
export const landingVanDienst = (dienst: string) => LANDINGEN.find((l) => l.dienst === dienst);

/** De landingspagina van een dienst, of het anker op /diensten als die er (nog) niet is. */
export const dienstHref = (dienst: string) => {
  const l = landingVanDienst(dienst);
  return l ? `/diensten/${l.slug}` : `/diensten#${dienst}`;
};
