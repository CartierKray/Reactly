/**
 * lib/bibliotheek.ts
 *
 * De componentenbibliotheek: welke componenten er zijn, in welke categorie,
 * gratis of met Reactly All Access, en hun props. De broncode zelf staat in
 * components/bibliotheek (component, demo en eventueel CSS); die wordt op de
 * server gelezen (lib/bibliotheek-bron.ts), dus dit bestand mag ook in de
 * browser draaien.
 */

export type Toegang = "gratis" | "all-access";
export type CategorieSlug = "achtergronden" | "kaarten" | "tekst" | "knoppen" | "beweging";

export const CATEGORIEEN: { slug: CategorieSlug; titel: string; uitleg: string }[] = [
  { slug: "achtergronden", titel: "Achtergronden", uitleg: "Sfeer achter je content: licht, sterren en rasters die leven." },
  { slug: "kaarten", titel: "Kaarten", uitleg: "Kaarten met licht, diepte en randen die bewegen." },
  { slug: "tekst", titel: "Tekst", uitleg: "Koppen en getallen die de aandacht pakken." },
  { slug: "knoppen", titel: "Knoppen", uitleg: "Knoppen die uitnodigen om te klikken." },
  { slug: "beweging", titel: "Beweging", uitleg: "Banden, banen, docks en lijsten in beweging." },
];

export type PropRij = { naam: string; type: string; standaard?: string; uitleg: string };

export type Onderdeel = {
  slug: string;
  titel: string;
  /** Eén zin voor de kaart in het overzicht. */
  kort: string;
  /** Uitleg bovenaan de pagina van het component. */
  uitleg: string;
  categorie: CategorieSlug;
  toegang: Toegang;
  /** Kleur van het component als "r g b", voor gloed en accenten. */
  toon: string;
  nieuw?: boolean;
  /** Bestandsnaam in components/bibliotheek (ook die van de demo). */
  bestand: string;
  /** Bijbehorende CSS in components/bibliotheek, voor in globals.css. */
  css?: string;
  /** Draait in de browser ("use client"). */
  client: boolean;
  /** Extra pakketten voor het voorbeeld (het component zelf heeft alleen clsx en tailwind-merge nodig). */
  demoPakketten?: string[];
  props: { component: string; rijen: PropRij[] }[];
  trefwoorden: string[];
};

const KLASSE: PropRij = { naam: "className", type: "string", uitleg: "Extra Tailwind-klassen." };

export const ONDERDELEN: Onderdeel[] = [
  {
    slug: "aurora",
    titel: "Aurora",
    kort: "Een zacht noorderlicht dat langzaam achter je content beweegt.",
    uitleg:
      "Vervaagde kleurvlakken die elk op hun eigen tempo rond drijven, met een zachte overgang naar je pagina. Puur CSS, dus ook bruikbaar in een servercomponent.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "139 92 246",
    bestand: "aurora.tsx",
    css: "aurora.css",
    client: false,
    props: [
      {
        component: "Aurora",
        rijen: [
          { naam: "colors", type: "string[]", standaard: '["#6366f1", "#a855f7", "#22d3ee", "#ec4899"]', uitleg: "Kleuren van het licht, elke CSS-kleur." },
          { naam: "speed", type: "number", standaard: "20", uitleg: "Seconden per beweging. Hoger is rustiger." },
          { naam: "intensity", type: "number", standaard: "0.55", uitleg: "Sterkte van het licht, van 0 tot 1." },
          { naam: "fade", type: "boolean", standaard: "true", uitleg: "Laat het licht naar onderen toe weglopen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["achtergrond", "gradient", "noorderlicht", "hero", "kleur"],
  },
  {
    slug: "meteors",
    titel: "Meteors",
    kort: "Vallende sterren die schuin door je vlak schieten.",
    uitleg:
      "Meteoren met een gloeiende kop en een staart die vervaagt. De posities liggen vast, dus server en browser renderen precies hetzelfde. Op zijn mooist op een donker vlak.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "56 189 248",
    bestand: "meteors.tsx",
    css: "meteors.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "Meteors",
        rijen: [
          { naam: "count", type: "number", standaard: "18", uitleg: "Aantal meteoren." },
          { naam: "angle", type: "number", standaard: "145", uitleg: "Richting van de val in graden: 0 is naar rechts, 90 recht naar beneden." },
          { naam: "tail", type: "number", standaard: "120", uitleg: "Lengte van de staart in px." },
          { naam: "color", type: "string", standaard: '"#ffffff"', uitleg: "Kleur van de meteoren." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["sterren", "achtergrond", "ruimte", "donker"],
  },
  {
    slug: "grid-spotlight",
    titel: "Grid Spotlight",
    kort: "Een raster dat oplicht onder je muis en vanzelf blijft leven.",
    uitleg:
      "Een rasterachtergrond met een gekleurde lichtbundel die je muis volgt. Zonder muis dwaalt het licht rustig over het vlak. Eén animatielus, en alleen zolang het raster in beeld is.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "34 211 238",
    nieuw: true,
    bestand: "grid-spotlight.tsx",
    client: true,
    props: [
      {
        component: "GridSpotlight",
        rijen: [
          { naam: "cellSize", type: "number", standaard: "44", uitleg: "Grootte van een rastervak in px." },
          { naam: "color", type: "string", standaard: '"56 189 248"', uitleg: 'Kleur van het licht als "r g b".' },
          { naam: "radius", type: "number", standaard: "260", uitleg: "Straal van de lichtbundel in px." },
          { naam: "drift", type: "boolean", standaard: "true", uitleg: "Laat het licht vanzelf bewegen als de muis er niet is." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["raster", "grid", "muis", "licht", "achtergrond"],
  },
  {
    slug: "spotlight-card",
    titel: "Spotlight Card",
    kort: "Een kaart die oplicht waar je muis is, tot in de rand.",
    uitleg:
      "Een zachte lichtvlek volgt je muis over het oppervlak, en de rand kleurt op dezelfde plek mee. Werkt met elke inhoud; op touch blijft de kaart gewoon rustig.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "99 102 241",
    bestand: "spotlight-card.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "SpotlightCard",
        rijen: [
          { naam: "color", type: "string", standaard: '"99 102 241"', uitleg: 'Kleur van het licht als "r g b".' },
          { naam: "radius", type: "number", standaard: "340", uitleg: "Straal van de lichtvlek in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["kaart", "hover", "licht", "rand", "features"],
  },
  {
    slug: "border-beam",
    titel: "Border Beam",
    kort: "Een lichtstraal die rond de rand van je kaart loopt.",
    uitleg:
      "Een komeet van licht die eindeloos rond de rand loopt, met een zachte gloed. Neemt de afronding van de ouder vanzelf over; zet er twee in met een vertraging voor een dubbele straal.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "236 72 153",
    bestand: "border-beam.tsx",
    css: "border-beam.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "BorderBeam",
        rijen: [
          { naam: "duration", type: "number", standaard: "6", uitleg: "Seconden per rondje." },
          { naam: "size", type: "number", standaard: "70", uitleg: "Lengte van de straal in graden." },
          { naam: "colorFrom", type: "string", standaard: '"#ec4899"', uitleg: "Kleur aan het begin van de straal." },
          { naam: "colorTo", type: "string", standaard: '"#a855f7"', uitleg: "Kleur van de kop van de straal." },
          { naam: "borderWidth", type: "number", standaard: "1.5", uitleg: "Dikte van de rand in px." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Vertraging in seconden; negatief om halverwege te beginnen." },
          { naam: "reverse", type: "boolean", standaard: "false", uitleg: "Laat de straal de andere kant op lopen." },
          { naam: "glow", type: "boolean", standaard: "true", uitleg: "Zachte gloed rond de straal." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["rand", "border", "licht", "prijs", "kaart"],
  },
  {
    slug: "tilt-card",
    titel: "Tilt Card",
    kort: "Een kaart die in 3D meekantelt, met lagen die boven het oppervlak zweven.",
    uitleg:
      "De kaart kantelt soepel mee met je muis en een glans volgt het licht. Met TiltCardItem laat je onderdelen op verschillende hoogtes boven de kaart zweven, voor echte diepte.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "245 158 11",
    bestand: "tilt-card.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "TiltCard",
        rijen: [
          { naam: "maxTilt", type: "number", standaard: "10", uitleg: "Maximale kanteling in graden, aan de rand van de kaart." },
          { naam: "scale", type: "number", standaard: "1.03", uitleg: "Hoeveel de kaart groeit onder de muis." },
          { naam: "glare", type: "boolean", standaard: "true", uitleg: "Glans die het licht volgt." },
          { naam: "containerClassName", type: "string", uitleg: "Klassen voor de buitenste laag met het perspectief." },
          KLASSE,
        ],
      },
      {
        component: "TiltCardItem",
        rijen: [
          { naam: "depth", type: "number", standaard: "30", uitleg: "Hoe ver het onderdeel boven de kaart zweeft, in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["3d", "kantelen", "perspectief", "product", "kaart"],
  },
  {
    slug: "text-shimmer",
    titel: "Text Shimmer",
    kort: "Tekst met een glans die er steeds overheen loopt.",
    uitleg:
      "Voor koppen die glanzen of een AI die aan het nadenken is. Puur CSS; de kleuren volgen licht en donker vanzelf en je kiest zelf het element.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "168 85 247",
    bestand: "text-shimmer.tsx",
    css: "text-shimmer.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "TextShimmer",
        rijen: [
          { naam: "as", type: "React.ElementType", standaard: '"span"', uitleg: 'Het element dat gerenderd wordt, bijvoorbeeld "h2".' },
          { naam: "duration", type: "number", standaard: "2.4", uitleg: "Seconden per glans." },
          { naam: "spread", type: "number", standaard: "12", uitleg: "Breedte van de glans, in procent van de tekst." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["tekst", "glans", "ai", "laden", "kop"],
  },
  {
    slug: "number-ticker",
    titel: "Number Ticker",
    kort: "Getallen die soepel optellen zodra ze in beeld komen.",
    uitleg:
      "Telt op met een zachte uitloop en de opmaak van je taal (1.284.000 in het Nederlands). Schermlezers horen meteen het eindgetal.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "16 185 129",
    bestand: "number-ticker.tsx",
    client: true,
    props: [
      {
        component: "NumberTicker",
        rijen: [
          { naam: "value", type: "number", uitleg: "Het getal waar de teller op eindigt (verplicht)." },
          { naam: "from", type: "number", standaard: "0", uitleg: "Het getal waar de teller begint." },
          { naam: "duration", type: "number", standaard: "2000", uitleg: "Duur van het optellen in ms." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Wachttijd in ms nadat het getal in beeld kwam." },
          { naam: "decimals", type: "number", standaard: "0", uitleg: "Aantal decimalen." },
          { naam: "locale", type: "string", standaard: '"nl-NL"', uitleg: "Taal voor de opmaak." },
          { naam: "prefix", type: "string", uitleg: 'Tekst voor het getal, bijvoorbeeld "€ ".' },
          { naam: "suffix", type: "string", uitleg: 'Tekst na het getal, bijvoorbeeld "%".' },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["getal", "teller", "statistiek", "cijfers", "dashboard"],
  },
  {
    slug: "word-rotate",
    titel: "Word Rotate",
    kort: "Woorden die elkaar afwisselen, terwijl de zin soepel meeschuift.",
    uitleg:
      "Het oude woord glijdt omhoog en vervaagt, het nieuwe komt van onderen scherp in beeld. De breedte groeit of krimpt soepel mee, zodat de zin eromheen nooit verspringt.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "217 70 239",
    bestand: "word-rotate.tsx",
    client: true,
    props: [
      {
        component: "WordRotate",
        rijen: [
          { naam: "words", type: "string[]", uitleg: "De woorden die elkaar afwisselen (verplicht)." },
          { naam: "interval", type: "number", standaard: "2600", uitleg: "Tijd per woord in ms." },
          { naam: "wordClassName", type: "string", uitleg: "Klassen voor elk woord, bijvoorbeeld een kleurverloop." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["woorden", "hero", "kop", "wisselen", "tekst"],
  },
  {
    slug: "typewriter",
    titel: "Typewriter",
    kort: "Typt, wacht en wist zinnen, met een menselijk tempo.",
    uitleg:
      "Zinnen verschijnen letter voor letter en verdwijnen weer. Het tempo wisselt een beetje zodat het echt voelt, en de cursor knippert alleen als er niet getypt wordt.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "20 184 166",
    bestand: "typewriter.tsx",
    css: "typewriter.css",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "Typewriter",
        rijen: [
          { naam: "words", type: "string[]", uitleg: "De zinnen die na elkaar getypt worden (verplicht)." },
          { naam: "typeSpeed", type: "number", standaard: "70", uitleg: "Gemiddelde tijd per letter bij het typen, in ms." },
          { naam: "deleteSpeed", type: "number", standaard: "35", uitleg: "Tijd per letter bij het wissen, in ms." },
          { naam: "pause", type: "number", standaard: "1800", uitleg: "Hoe lang een hele zin blijft staan, in ms." },
          { naam: "loop", type: "boolean", standaard: "true", uitleg: "Na de laatste zin opnieuw beginnen." },
          { naam: "cursorClassName", type: "string", uitleg: "Klassen voor de cursor." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["typen", "zoeken", "ai", "tekst", "cursor"],
  },
  {
    slug: "shimmer-button",
    titel: "Shimmer Button",
    kort: "Een knop met een lichtflits die er steeds overheen trekt.",
    uitleg:
      "Een donkere knop met een glanzende bovenrand, een lichtflits die er regelmatig overheen trekt en een gekleurde gloed bij hover. Puur CSS.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "59 130 246",
    bestand: "shimmer-button.tsx",
    css: "shimmer-button.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "ShimmerButton",
        rijen: [
          { naam: "shimmerColor", type: "string", standaard: '"#ffffff"', uitleg: "Kleur van de lichtflits." },
          { naam: "shimmerDuration", type: "number", standaard: "3", uitleg: "Seconden tussen twee flitsen." },
          { naam: "background", type: "string", uitleg: "Achtergrond van de knop: een kleur of verloop." },
          { naam: "glow", type: "string", standaard: '"99 102 241"', uitleg: 'Kleur van de gloed bij hover, als "r g b".' },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "cta", "glans", "button"],
  },
  {
    slug: "magnetic-button",
    titel: "Magnetic Button",
    kort: "Een knop die naar je muis toe trekt zodra je in de buurt komt.",
    uitleg:
      "De knop trekt naar je muis, het label beweegt net iets minder mee voor diepte en een lichtvlek volgt de cursor. Veert soepel terug zodra je weggaat.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "249 115 22",
    bestand: "magnetic-button.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "MagneticButton",
        rijen: [
          { naam: "strength", type: "number", standaard: "0.35", uitleg: "Hoe sterk de knop naar de muis trekt, van 0 tot 1." },
          { naam: "radius", type: "number", standaard: "90", uitleg: "Afstand in px rond de knop waarbinnen hij reageert." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "magneet", "muis", "cta", "interactie"],
  },
  {
    slug: "marquee",
    titel: "Marquee",
    kort: "Een eindeloze band voor logo's, reviews of kenmerken.",
    uitleg:
      "Een naadloze band die horizontaal of verticaal loopt, beide kanten op. Stopt bij hover en vervaagt aan de randen. Puur CSS.",
    categorie: "beweging",
    toegang: "gratis",
    toon: "14 165 233",
    bestand: "marquee.tsx",
    css: "marquee.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "Marquee",
        rijen: [
          { naam: "reverse", type: "boolean", standaard: "false", uitleg: "Laat de band de andere kant op lopen." },
          { naam: "vertical", type: "boolean", standaard: "false", uitleg: "Verticaal in plaats van horizontaal." },
          { naam: "pauseOnHover", type: "boolean", standaard: "true", uitleg: "Stop met bewegen zolang de muis erop staat." },
          { naam: "duration", type: "number", standaard: "40", uitleg: "Seconden voor één volle ronde." },
          { naam: "gap", type: "string", standaard: '"1rem"', uitleg: "Ruimte tussen de items." },
          { naam: "repeat", type: "number", standaard: "2", uitleg: "Hoe vaak de inhoud herhaald wordt." },
          { naam: "fade", type: "boolean", standaard: "true", uitleg: "Laat de randen vervagen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["logo", "band", "reviews", "scroll", "eindeloos"],
  },
  {
    slug: "orbit",
    titel: "Orbit",
    kort: "Iconen die in banen rond een middelpunt draaien.",
    uitleg:
      "Items draaien in een baan rond je logo, netjes over de cirkel verdeeld en altijd rechtop. Combineer banen met elk een eigen straal, tempo en richting.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "124 58 237",
    bestand: "orbit.tsx",
    css: "orbit.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "Orbit",
        rijen: [
          { naam: "radius", type: "number", standaard: "140", uitleg: "Straal van de baan in px." },
          { naam: "duration", type: "number", standaard: "24", uitleg: "Seconden voor één rondje." },
          { naam: "reverse", type: "boolean", standaard: "false", uitleg: "Draai tegen de klok in." },
          { naam: "path", type: "boolean", standaard: "true", uitleg: "Toon de baan als dunne cirkel." },
          { naam: "startAngle", type: "number", standaard: "0", uitleg: "Startpositie van het eerste item, in graden." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["baan", "integraties", "iconen", "cirkel", "logo"],
  },
  {
    slug: "dock",
    titel: "Dock",
    kort: "Een dock zoals op de Mac, met iconen die naar je muis toe groeien.",
    uitleg:
      "Iconen groeien soepel naar je muis toe, met een label erboven en een stipje voor wat open staat. Ook met het toetsenbord te bedienen.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "6 182 212",
    bestand: "dock.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "Dock",
        rijen: [
          { naam: "iconSize", type: "number", standaard: "44", uitleg: "Grootte van een icoon in rust, in px." },
          { naam: "magnification", type: "number", standaard: "72", uitleg: "Grootte van het icoon recht onder de muis, in px." },
          { naam: "distance", type: "number", standaard: "150", uitleg: "Bereik van het vergroten rond de muis, in px." },
          KLASSE,
        ],
      },
      {
        component: "DockItem",
        rijen: [
          { naam: "label", type: "string", uitleg: "Naam van het icoon, voor het label en schermlezers (verplicht)." },
          { naam: "href", type: "string", uitleg: "Maak er een link van." },
          { naam: "active", type: "boolean", standaard: "false", uitleg: "Toon een stipje: deze app staat open." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["dock", "mac", "navigatie", "iconen", "menu"],
  },
  {
    slug: "animated-list",
    titel: "Animated List",
    kort: "Meldingen die één voor één binnenkomen, zoals op je telefoon.",
    uitleg:
      "Nieuwe items komen bovenaan binnen terwijl de rest soepel opschuift. Loopt eindeloos door met de items die je meegeeft en toont er nooit meer dan je wilt.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "244 63 94",
    nieuw: true,
    bestand: "animated-list.tsx",
    css: "animated-list.css",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "AnimatedList",
        rijen: [
          { naam: "delay", type: "number", standaard: "1700", uitleg: "Tijd tussen twee nieuwe items, in ms." },
          { naam: "max", type: "number", standaard: "4", uitleg: "Maximaal aantal zichtbare items." },
          { naam: "loop", type: "boolean", standaard: "true", uitleg: "Na het laatste item opnieuw beginnen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["meldingen", "notificaties", "lijst", "feed", "dashboard"],
  },
];

export const vindOnderdeel = (slug: string) => ONDERDELEN.find((o) => o.slug === slug);
export const categorieVan = (slug: CategorieSlug) => CATEGORIEEN.find((c) => c.slug === slug)!;

/** Cijfers voor het All Access-blok en de kop van het overzicht. */
export const BIBLIOTHEEK_CIJFERS = {
  componenten: ONDERDELEN.length,
  categorieen: CATEGORIEEN.length,
  gratis: ONDERDELEN.filter((o) => o.toegang === "gratis").length,
  allAccess: ONDERDELEN.filter((o) => o.toegang === "all-access").length,
};

/** De componenten per categorie, in de volgorde van CATEGORIEEN. */
export const PER_CATEGORIE = CATEGORIEEN.map((c) => ({ ...c, onderdelen: ONDERDELEN.filter((o) => o.categorie === c.slug) }));
