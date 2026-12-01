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
export type CategorieSlug = "achtergronden" | "kaarten" | "tekst" | "knoppen" | "beweging" | "interface" | "formulieren" | "secties";

export const CATEGORIEEN: { slug: CategorieSlug; titel: string; uitleg: string }[] = [
  { slug: "achtergronden", titel: "Achtergronden", uitleg: "Sfeer achter je content: licht, sterren en rasters die leven." },
  { slug: "kaarten", titel: "Kaarten", uitleg: "Kaarten met licht, diepte en randen die bewegen." },
  { slug: "tekst", titel: "Tekst", uitleg: "Koppen en getallen die de aandacht pakken." },
  { slug: "knoppen", titel: "Knoppen", uitleg: "Knoppen die uitnodigen om te klikken." },
  { slug: "beweging", titel: "Beweging", uitleg: "Banden, banen, docks en lijsten in beweging." },
  { slug: "interface", titel: "Interface", uitleg: "Tabs, menu's, schakelaars en tijdlijnen die soepel reageren." },
  { slug: "formulieren", titel: "Formulieren", uitleg: "Velden, keuzes en uploads die prettig invullen." },
  { slug: "secties", titel: "Secties", uitleg: "Complete blokken: hero, prijzen, kenmerken, CTA en footer." },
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
    slug: "vortex",
    titel: "Vortex",
    kort: "Deeltjes die in een draaikolk naar het midden spiralen.",
    uitleg:
      "Honderden deeltjes die naar het midden spiralen en zachte sporen achterlaten. Eén canvas, scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "129 140 248",
    nieuw: true,
    bestand: "vortex.tsx",
    client: true,
    props: [
      {
        component: "Vortex",
        rijen: [
          { naam: "count", type: "number", standaard: "520", uitleg: "Aantal deeltjes." },
          { naam: "baseHue", type: "number", standaard: "230", uitleg: "Basistint (0-360)." },
          { naam: "hueRange", type: "number", standaard: "110", uitleg: "Hoe ver de tint uitwaaiert." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Snelheid." },
          { naam: "background", type: "string", standaard: "\"#05060a\"", uitleg: "Achtergrondkleur (hex)." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["draaikolk", "deeltjes", "canvas", "hero", "ruimte"],
  },
  {
    slug: "background-lines",
    titel: "Background Lines",
    kort: "Lichtpulsen die langs gebogen lijnen reizen.",
    uitleg:
      "Gebogen lijnen over de hele achtergrond met lichtpulsen die er rustig langs reizen. Eén SVG, puur CSS, scherp op elk scherm.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "129 140 248",
    nieuw: true,
    bestand: "background-lines.tsx",
    css: "background-lines.css",
    client: false,
    props: [
      {
        component: "BackgroundLines",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#818cf8\"", uitleg: "Kleur van de pulsen." },
          { naam: "lines", type: "number", standaard: "9", uitleg: "Aantal lijnen." },
          { naam: "duration", type: "number", standaard: "9", uitleg: "Seconden per puls." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["lijnen", "data", "svg", "hero", "stroom"],
  },
  {
    slug: "particle-network",
    titel: "Particle Network",
    kort: "Een netwerk van punten dat naar je cursor reikt.",
    uitleg:
      "Punten die traag zweven en lijnen trekken naar hun buren, met je muis als extra knooppunt. Eén canvas, stopt buiten beeld.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "particle-network.tsx",
    client: true,
    props: [
      {
        component: "ParticleNetwork",
        rijen: [
          { naam: "density", type: "number", standaard: "1", uitleg: "Dichtheid van de punten." },
          { naam: "color", type: "string", standaard: "\"#818cf8\"", uitleg: "Kleur (hex)." },
          { naam: "linkDistance", type: "number", standaard: "130", uitleg: "Maximale lijnafstand in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["netwerk", "deeltjes", "verbinding", "canvas", "tech"],
  },
  {
    slug: "grid-pattern",
    titel: "Grid Pattern",
    kort: "Een raster waarin vakjes zacht oplichten.",
    uitleg:
      "Een fijn raster waarin steeds andere vakjes oplichten en weer doven, met vervaging naar de randen.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "grid-pattern.tsx",
    css: "grid-pattern.css",
    client: true,
    props: [
      {
        component: "GridPattern",
        rijen: [
          { naam: "size", type: "number", standaard: "44", uitleg: "Maat van een vakje in px." },
          { naam: "squares", type: "number", standaard: "16", uitleg: "Hoeveel vakjes tegelijk oplichten." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de vakjes." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["raster", "vakjes", "patroon", "hero", "subtiel"],
  },
  {
    slug: "ripple-background",
    titel: "Ripple Background",
    kort: "Ringen die als een sonar uitdijen.",
    uitleg:
      "Ringen die vanuit het midden rustig uitdijen, achter een logo, app-icoon of melding. Puur CSS.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "ripple-background.tsx",
    css: "ripple-background.css",
    client: false,
    props: [
      {
        component: "RippleBackground",
        rijen: [
          { naam: "rings", type: "number", standaard: "6", uitleg: "Aantal ringen." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de ringen." },
          { naam: "maxSize", type: "number", standaard: "720", uitleg: "Grootste doorsnede in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["ringen", "sonar", "puls", "logo", "app"],
  },
  {
    slug: "spotlight-beam",
    titel: "Spotlight Beam",
    kort: "Een lichtbundel die van boven binnenzwaait.",
    uitleg:
      "Een schuine lichtbundel die bij het laden binnenzwaait en op je kop blijft schijnen. Puur SVG en CSS, het mooist op donker.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "250 250 250",
    nieuw: true,
    bestand: "spotlight-beam.tsx",
    css: "spotlight-beam.css",
    client: false,
    props: [
      {
        component: "SpotlightBeam",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#ffffff\"", uitleg: "Kleur van het licht." },
          { naam: "intensity", type: "number", standaard: "0.2", uitleg: "Hoe fel (0-1)." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["spotlight", "licht", "hero", "donker", "theater"],
  },
  {
    slug: "hover-border-card",
    titel: "Hover Border Card",
    kort: "Een rand die oplicht precies waar je muis is.",
    uitleg:
      "Een zachte gloed die langs de rand meeglijdt met je muis, met een vleugje licht in de kaart zelf.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "139 92 246",
    nieuw: true,
    bestand: "hover-border-card.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "HoverBorderCard",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#8b5cf6\"", uitleg: "Kleur van de gloed." },
          { naam: "radius", type: "number", standaard: "220", uitleg: "Straal van de gloed in px." },
          { naam: "contentClassName", type: "string", uitleg: "Klassen voor het binnenvlak." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["rand", "gloed", "hover", "muis", "kaart"],
  },
  {
    slug: "focus-cards",
    titel: "Focus Cards",
    kort: "Kaarten waarbij de rest vervaagt als je er één kiest.",
    uitleg:
      "Een raster van beeldkaarten: de kaart onder je muis komt naar voren, de andere vervagen. Voor portfolio's en cases.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "236 72 153",
    nieuw: true,
    bestand: "focus-cards.tsx",
    client: true,
    props: [
      {
        component: "FocusCards",
        rijen: [
          { naam: "cards", type: "FocusCard[]", uitleg: "Kaarten: title, src, gradient en meta." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["portfolio", "cases", "focus", "blur", "raster"],
  },
  {
    slug: "depth-card",
    titel: "Depth Card",
    kort: "Lagen die op verschillende diepte meebewegen.",
    uitleg:
      "Een kaart met lagen die bij muisbeweging op verschillende diepte verschuiven: een echt 3D-gevoel zonder WebGL.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "244 63 94",
    nieuw: true,
    bestand: "depth-card.tsx",
    client: true,
    props: [
      {
        component: "DepthCard",
        rijen: [
          { naam: "layers", type: "DepthLayer[]", uitleg: "Lagen: content, depth en className." },
          { naam: "strength", type: "number", standaard: "28", uitleg: "Maximale verschuiving in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["3d", "diepte", "parallax", "lagen", "hover"],
  },
  {
    slug: "testimonial-card",
    titel: "Testimonial Card",
    kort: "Een zakelijke reviewkaart met sterren en naam.",
    uitleg:
      "Sterren, citaat, naam, functie en bedrijf, met initialen of een eigen foto. Ook als servercomponent.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "245 158 11",
    nieuw: true,
    bestand: "testimonial-card.tsx",
    client: false,
    props: [
      {
        component: "TestimonialCard",
        rijen: [
          { naam: "quote", type: "string", uitleg: "Het citaat." },
          { naam: "name", type: "string", uitleg: "Naam." },
          { naam: "role", type: "string", uitleg: "Functie." },
          { naam: "company", type: "string", uitleg: "Bedrijf." },
          { naam: "rating", type: "number", standaard: "5", uitleg: "Aantal sterren." },
          { naam: "image", type: "string", uitleg: "Foto (url)." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["review", "testimonial", "sterren", "citaat", "social proof"],
  },
  {
    slug: "feature-card",
    titel: "Feature Card",
    kort: "Een kenmerk met een kleurverloop dat langs de rand glijdt.",
    uitleg:
      "Icoon, titel en tekst; bij hover glijdt er een kleurverloop langs de rand en licht het icoon op. Puur CSS, ook als link.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "feature-card.tsx",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "FeatureCard",
        rijen: [
          { naam: "icon", type: "ReactNode", uitleg: "Icoon." },
          { naam: "title", type: "ReactNode", uitleg: "Titel." },
          { naam: "description", type: "ReactNode", uitleg: "Tekst." },
          { naam: "href", type: "string", uitleg: "Maakt er een link van." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Accentkleur." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["kenmerk", "feature", "icoon", "hover", "rand"],
  },
  {
    slug: "product-card",
    titel: "Product Card",
    kort: "Een webshopkaart met kleurkeuze en een slimme knop.",
    uitleg:
      "Tweede beeld bij hover, label, beoordeling, kleurkeuze en een knop die bevestigt met een vinkje.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "16 185 129",
    nieuw: true,
    bestand: "product-card.tsx",
    client: true,
    props: [
      {
        component: "ProductCard",
        rijen: [
          { naam: "title", type: "string", uitleg: "Productnaam." },
          { naam: "price", type: "string", uitleg: "Prijs." },
          { naam: "oldPrice", type: "string", uitleg: "Oude prijs." },
          { naam: "images", type: "[string, string?]", uitleg: "Eerste en tweede beeld." },
          { naam: "badge", type: "string", uitleg: "Label." },
          { naam: "colors", type: "string[]", uitleg: "Kleuren om uit te kiezen." },
          { naam: "onAdd", type: "(kleur?: string) => void", uitleg: "Bij toevoegen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["webshop", "product", "e-commerce", "winkelwagen", "kaart"],
  },
  {
    slug: "glass-card",
    titel: "Glass Card",
    kort: "Mat glas met een lichtreflectie die je muis volgt.",
    uitleg:
      "Een kaart van mat glas met een lichtreflectie die je muis volgt en een dunne lichtrand. Het mooist boven kleur.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "14 165 233",
    nieuw: true,
    bestand: "glass-card.tsx",
    client: true,
    props: [
      {
        component: "GlassCard",
        rijen: [
          { naam: "blur", type: "number", standaard: "18", uitleg: "Vervaging in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["glas", "glassmorphism", "blur", "reflectie", "kaart"],
  },
  {
    slug: "text-reveal-scroll",
    titel: "Text Reveal Scroll",
    kort: "Woorden die één voor één oplichten terwijl je scrolt.",
    uitleg:
      "Een alinea waarvan de woorden van gedempt naar volle kleur gaan terwijl je scrolt. Voor je missie of grote quote.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "text-reveal-scroll.tsx",
    client: true,
    props: [
      {
        component: "TextRevealScroll",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "dimClassName", type: "string", standaard: "\"opacity-20\"", uitleg: "Klassen voor nog niet opgelichte woorden." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["scroll", "reveal", "quote", "missie", "woorden"],
  },
  {
    slug: "big-marquee",
    titel: "Big Marquee",
    kort: "Reuzentekst die in twee rijen voorbij schuift.",
    uitleg:
      "Twee rijen reuzentekst die tegen elkaar in schuiven, één gevuld en één als contour. Puur CSS, pauzeert bij hover.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "244 63 94",
    nieuw: true,
    bestand: "big-marquee.tsx",
    css: "big-marquee.css",
    client: false,
    props: [
      {
        component: "BigMarquee",
        rijen: [
          { naam: "items", type: "string[]", uitleg: "De woorden." },
          { naam: "duration", type: "number", standaard: "30", uitleg: "Seconden per ronde." },
          { naam: "separator", type: "ReactNode", standaard: "\"✦\"", uitleg: "Teken ertussen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["marquee", "groot", "statement", "band", "typografie"],
  },
  {
    slug: "number-flow",
    titel: "Number Flow",
    kort: "Cijfers die als een gokautomaat naar hun waarde rollen.",
    uitleg:
      "Elke cijferkolom rolt soepel naar de nieuwe waarde. Voor wisselende prijzen, tellers en live statistieken.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "16 185 129",
    nieuw: true,
    bestand: "number-flow.tsx",
    client: true,
    props: [
      {
        component: "NumberFlow",
        rijen: [
          { naam: "value", type: "number", uitleg: "Het getal." },
          { naam: "decimals", type: "number", standaard: "0", uitleg: "Aantal decimalen." },
          { naam: "locale", type: "string", standaard: "\"nl-NL\"", uitleg: "Taal voor de opmaak." },
          { naam: "prefix", type: "string", uitleg: "Tekst ervoor." },
          { naam: "suffix", type: "string", uitleg: "Tekst erna." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["getal", "teller", "prijs", "animatie", "rollen"],
  },
  {
    slug: "glitch-text",
    titel: "Glitch Text",
    kort: "Een kop die af en toe even hapert.",
    uitleg:
      "Twee kleurlagen die kort uit elkaar schieten en weer samenvallen. Voor tech, gaming en alles met een randje.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "34 211 238",
    nieuw: true,
    bestand: "glitch-text.tsx",
    css: "glitch-text.css",
    client: false,
    props: [
      {
        component: "GlitchText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "colors", type: "[string, string]", standaard: "[\"#22d3ee\", \"#f43f5e\"]", uitleg: "Kleuren van de twee lagen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["glitch", "tech", "gaming", "kop", "effect"],
  },
  {
    slug: "wave-text",
    titel: "Wave Text",
    kort: "Letters die als een golf op en neer deinen.",
    uitleg:
      "Letters die om de beurt omhoog deinen. Speels voor een knop, label of laadscherm. Puur CSS.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "wave-text.tsx",
    css: "wave-text.css",
    client: false,
    props: [
      {
        component: "WaveText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "stagger", type: "number", standaard: "70", uitleg: "Tijd tussen letters in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["golf", "letters", "laden", "speels", "animatie"],
  },
  {
    slug: "animated-underline",
    titel: "Animated Underline",
    kort: "Links met een onderstreping die binnenglijdt.",
    uitleg:
      "Van links, vanuit het midden, of als markering achter de tekst. Puur CSS, voor navigatie en lopende tekst.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "animated-underline.tsx",
    client: false,
    props: [
      {
        component: "AnimatedUnderline",
        rijen: [
          { naam: "variant", type: "\"slide\" | \"center\" | \"highlight\"", standaard: "\"slide\"", uitleg: "Soort onderstreping." },
          { naam: "color", type: "string", standaard: "\"currentColor\"", uitleg: "Kleur." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["link", "onderstreping", "hover", "navigatie", "markering"],
  },
  {
    slug: "split-hover-text",
    titel: "Split Hover Text",
    kort: "Letters die bij hover één voor één omhoog springen.",
    uitleg:
      "De letters springen bij hover omhoog en een tweede laag in accentkleur schuift erin. Voor menu's en grote links.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "236 72 153",
    nieuw: true,
    bestand: "split-hover-text.tsx",
    client: false,
    props: [
      {
        component: "SplitHoverText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de tweede laag." },
          { naam: "stagger", type: "number", standaard: "25", uitleg: "Tijd tussen letters in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["hover", "letters", "menu", "link", "typografie"],
  },
  {
    slug: "gradient-border-button",
    titel: "Gradient Border Button",
    kort: "Een knop met een rand van draaiend kleurlicht.",
    uitleg:
      "Een donkere knop met een kleurrand die rondjes draait en bij hover feller wordt. Puur CSS.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "236 72 153",
    nieuw: true,
    bestand: "gradient-border-button.tsx",
    css: "gradient-border-button.css",
    client: false,
    props: [
      {
        component: "GradientBorderButton",
        rijen: [
          { naam: "colors", type: "string[]", standaard: "[\"#6366f1\", \"#ec4899\", \"#f59e0b\", \"#22d3ee\"]", uitleg: "Kleuren van de rand." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "rand", "gradient", "cta", "glow"],
  },
  {
    slug: "fill-button",
    titel: "Fill Button",
    kort: "Een knop die vult vanaf de kant waar je binnenkomt.",
    uitleg:
      "De vulling groeit vanaf het punt waar je muis binnenkomt en loopt er ook zo weer uit.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "10 10 10",
    nieuw: true,
    bestand: "fill-button.tsx",
    client: true,
    props: [
      {
        component: "FillButton",
        rijen: [
          { naam: "fill", type: "string", standaard: "\"#0a0a0a\"", uitleg: "Kleur van de vulling." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "hover", "vullen", "cta", "richting"],
  },
  {
    slug: "loading-button",
    titel: "Loading Button",
    kort: "Klaar, bezig en gelukt in één knop.",
    uitleg:
      "Drie standen die soepel in elkaar overlopen: klaar, bezig met spinner en gelukt met vinkje. Mislukt het, dan schudt hij.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "16 185 129",
    nieuw: true,
    bestand: "loading-button.tsx",
    client: true,
    props: [
      {
        component: "LoadingButton",
        rijen: [
          { naam: "onClick", type: "() => Promise<unknown> | void", uitleg: "De actie." },
          { naam: "successText", type: "string", standaard: "\"Gelukt\"", uitleg: "Tekst bij succes." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["laden", "spinner", "formulier", "status", "knop"],
  },
  {
    slug: "confetti-button",
    titel: "Confetti Button",
    kort: "Een knop die confetti afvuurt bij een klik.",
    uitleg:
      "Een kleine explosie confetti vanuit de knop zelf, voor het moment van succes. Geen afhankelijkheden.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "245 158 11",
    nieuw: true,
    bestand: "confetti-button.tsx",
    client: true,
    props: [
      {
        component: "ConfettiButton",
        rijen: [
          { naam: "colors", type: "string[]", uitleg: "Kleuren van de confetti." },
          { naam: "pieces", type: "number", standaard: "28", uitleg: "Aantal snippers." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["confetti", "feest", "succes", "knop", "klik"],
  },
  {
    slug: "glow-button",
    titel: "Glow Button",
    kort: "Een knop met een neongloed die opbloeit.",
    uitleg:
      "Een neongloed eronder die bij hover opbloeit, met een fijne lichtrand bovenaan. Puur CSS.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "139 92 246",
    nieuw: true,
    bestand: "glow-button.tsx",
    client: false,
    props: [
      {
        component: "GlowButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#8b5cf6\"", uitleg: "Kleur." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["neon", "gloed", "knop", "donker", "cta"],
  },
  {
    slug: "split-button",
    titel: "Split Button",
    kort: "Eén hoofdactie met alternatieven in een menu.",
    uitleg:
      "Een hoofdactie met een pijltje voor de alternatieven, in een menu dat soepel openvouwt.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "split-button.tsx",
    client: true,
    props: [
      {
        component: "SplitButton",
        rijen: [
          { naam: "label", type: "string", uitleg: "Hoofdactie." },
          { naam: "onClick", type: "() => void", uitleg: "Bij de hoofdactie." },
          { naam: "options", type: "SplitButtonOptie[]", uitleg: "Alternatieven met label en onSelect." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "menu", "acties", "dropdown", "publiceren"],
  },
  {
    slug: "icon-button",
    titel: "Icon Button",
    kort: "Ronde iconenknoppen met een tooltip.",
    uitleg:
      "Een ronde iconenknop met tooltip bij hover of focus en een ring die oplicht. Altijd met een toegankelijke naam.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "icon-button.tsx",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "IconButton",
        rijen: [
          { naam: "label", type: "string", uitleg: "Naam en tooltip." },
          { naam: "variant", type: "\"solid\" | \"outline\" | \"ghost\"", standaard: "\"outline\"", uitleg: "Stijl." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["icoon", "tooltip", "knop", "toolbar", "toegankelijk"],
  },
  {
    slug: "infinite-cards",
    titel: "Infinite Cards",
    kort: "Een band met kaarten die eindeloos voorbij glijdt.",
    uitleg:
      "Reviews, citaten of cases die eindeloos voorbij glijden, met vervaging aan de randen. Pauzeert bij hover.",
    categorie: "beweging",
    toegang: "gratis",
    toon: "245 158 11",
    nieuw: true,
    bestand: "infinite-cards.tsx",
    css: "infinite-cards.css",
    client: false,
    props: [
      {
        component: "InfiniteCards",
        rijen: [
          { naam: "items", type: "InfiniteCardItem[]", uitleg: "Kaarten: quote, name en title." },
          { naam: "direction", type: "\"left\" | \"right\"", standaard: "\"left\"", uitleg: "Richting." },
          { naam: "duration", type: "number", standaard: "40", uitleg: "Seconden per ronde." },
          { naam: "pauseOnHover", type: "boolean", standaard: "true", uitleg: "Pauzeren bij hover." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["reviews", "band", "marquee", "testimonials", "eindeloos"],
  },
  {
    slug: "parallax-scroll",
    titel: "Parallax Scroll",
    kort: "Drie kolommen die op een eigen tempo scrollen.",
    uitleg:
      "Een raster waarvan de kolommen tijdens het scrollen elk op een eigen tempo bewegen. Voor portfolio's en moodboards.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "168 85 247",
    nieuw: true,
    bestand: "parallax-scroll.tsx",
    client: true,
    props: [
      {
        component: "ParallaxScroll",
        rijen: [
          { naam: "items", type: "ReactNode[]", uitleg: "De tegels." },
          { naam: "strength", type: "number", standaard: "140", uitleg: "Maximale verschuiving in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["parallax", "scroll", "portfolio", "raster", "beweging"],
  },
  {
    slug: "floating-icons",
    titel: "Floating Icons",
    kort: "Iconen die in een ring rond je content zweven.",
    uitleg:
      "Iconen of logo's die rond je content zweven, elk op een eigen ritme. Voor integraties en tech stacks. Puur CSS.",
    categorie: "beweging",
    toegang: "gratis",
    toon: "14 165 233",
    nieuw: true,
    bestand: "floating-icons.tsx",
    css: "floating-icons.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "FloatingIcons",
        rijen: [
          { naam: "items", type: "ReactNode[]", uitleg: "De zwevende elementen." },
          { naam: "radius", type: "number", standaard: "40", uitleg: "Straal van de ring in %." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["integraties", "iconen", "zweven", "logo's", "stack"],
  },
  {
    slug: "scroll-velocity-text",
    titel: "Scroll Velocity Text",
    kort: "Tekst die versnelt naarmate je harder scrolt.",
    uitleg:
      "Twee rijen tekst die rustig schuiven en versnellen als je harder scrolt, en dan weer uitlopen.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "244 63 94",
    nieuw: true,
    bestand: "scroll-velocity-text.tsx",
    client: true,
    props: [
      {
        component: "ScrollVelocityText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "baseVelocity", type: "number", standaard: "60", uitleg: "Basissnelheid in px/s." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["scroll", "snelheid", "marquee", "energie", "typografie"],
  },
  {
    slug: "stagger-grid",
    titel: "Stagger Grid",
    kort: "Kaarten die één voor één invliegen.",
    uitleg:
      "Een raster waarvan de kaarten na elkaar invliegen zodra het in beeld komt: zacht omhoog en uit de blur.",
    categorie: "beweging",
    toegang: "gratis",
    toon: "16 185 129",
    nieuw: true,
    bestand: "stagger-grid.tsx",
    client: true,
    props: [
      {
        component: "StaggerGrid",
        rijen: [
          { naam: "stagger", type: "number", standaard: "90", uitleg: "Tijd tussen kaarten in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["stagger", "raster", "in beeld", "animatie", "kaarten"],
  },
  {
    slug: "hover-reveal-list",
    titel: "Hover Reveal List",
    kort: "Een lijst waarbij een voorbeeld je muis volgt.",
    uitleg:
      "Een redactionele lijst met cases of projecten; bij hover volgt een voorbeeldkaart je muis.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "236 72 153",
    nieuw: true,
    bestand: "hover-reveal-list.tsx",
    client: true,
    props: [
      {
        component: "HoverRevealList",
        rijen: [
          { naam: "items", type: "HoverRevealItem[]", uitleg: "Regels: title, meta, image, color en href." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["lijst", "cases", "hover", "portfolio", "redactioneel"],
  },
  {
    slug: "floating-navbar",
    titel: "Floating Navbar",
    kort: "Een pil-navigatie die meebeweegt met je scroll.",
    uitleg:
      "Een zwevende navigatie die wegglijdt als je naar beneden scrolt en terugkomt als je omhoog scrolt.",
    categorie: "interface",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "floating-navbar.tsx",
    client: true,
    props: [
      {
        component: "FloatingNavbar",
        rijen: [
          { naam: "items", type: "FloatingNavItem[]", uitleg: "Links met label en href." },
          { naam: "cta", type: "{ label: string; href: string }", uitleg: "Knop rechts." },
          { naam: "target", type: "RefObject<HTMLElement | null>", uitleg: "Eigen scrollvak." },
          { naam: "logo", type: "ReactNode", uitleg: "Logo." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["navigatie", "navbar", "menu", "scroll", "header"],
  },
  {
    slug: "dropdown-menu",
    titel: "Dropdown Menu",
    kort: "Een menu met iconen, sneltoetsen en groepen.",
    uitleg:
      "Een menu dat soepel openvouwt, met iconen, sneltoetsen, lijnen en een rode actie. Volledig met het toetsenbord.",
    categorie: "interface",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "dropdown-menu.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "DropdownMenu",
        rijen: [
          { naam: "trigger", type: "ReactNode", uitleg: "Inhoud van de knop." },
          { naam: "groups", type: "DropdownItem[][]", uitleg: "Groepen met items." },
          { naam: "align", type: "\"start\" | \"end\"", standaard: "\"start\"", uitleg: "Uitlijning." },
        ],
      },
    ],
    trefwoorden: ["menu", "dropdown", "acties", "toetsenbord", "toegankelijk"],
  },
  {
    slug: "tooltip",
    titel: "Tooltip",
    kort: "Een tooltip die zacht invliegt, met pijltje.",
    uitleg:
      "Boven, onder, links of rechts, met een kleine vertraging. Werkt bij hover én focus.",
    categorie: "interface",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "tooltip.tsx",
    client: true,
    props: [
      {
        component: "Tooltip",
        rijen: [
          { naam: "content", type: "ReactNode", uitleg: "Inhoud." },
          { naam: "side", type: "\"top\" | \"bottom\" | \"left\" | \"right\"", standaard: "\"top\"", uitleg: "Kant." },
          { naam: "delay", type: "number", standaard: "120", uitleg: "Vertraging in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["tooltip", "hulp", "hover", "focus", "toegankelijk"],
  },
  {
    slug: "modal-dialog",
    titel: "Modal Dialog",
    kort: "Een venster dat zacht opent met vervaagde achtergrond.",
    uitleg:
      "Opent met een zachte zoom; Esc of een klik ernaast sluit, de focus gaat netjes heen en terug.",
    categorie: "interface",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "modal-dialog.tsx",
    client: true,
    props: [
      {
        component: "ModalDialog",
        rijen: [
          { naam: "open", type: "boolean", uitleg: "Gecontroleerd open." },
          { naam: "onOpenChange", type: "(open: boolean) => void", uitleg: "Bij openen en sluiten." },
          { naam: "title", type: "ReactNode", uitleg: "Titel." },
          { naam: "description", type: "ReactNode", uitleg: "Uitleg." },
          { naam: "footer", type: "ReactNode", uitleg: "Knoppen onderaan." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["modal", "dialog", "venster", "popup", "bevestigen"],
  },
  {
    slug: "toast-stack",
    titel: "Toast Stack",
    kort: "Meldingen als een stapel die uitwaaiert.",
    uitleg:
      "Meldingen die rechtsonder stapelen en bij hover uitwaaieren, met een aftelbalkje. Met de hook useToasts.",
    categorie: "interface",
    toegang: "all-access",
    toon: "16 185 129",
    nieuw: true,
    bestand: "toast-stack.tsx",
    client: true,
    props: [
      {
        component: "ToastStack",
        rijen: [
          { naam: "toasts", type: "ToastItem[]", uitleg: "De meldingen (uit useToasts)." },
          { naam: "onDismiss", type: "(id: number) => void", uitleg: "Sluiten." },
          { naam: "duration", type: "number", standaard: "4500", uitleg: "Duur in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["toast", "melding", "notificatie", "stapel", "feedback"],
  },
  {
    slug: "stepper",
    titel: "Stepper",
    kort: "Een voortgangsbalk in stappen met vinkjes.",
    uitleg:
      "Afgeronde stappen krijgen een vinkje, de lijn vult zich mee en de huidige stap licht op. Klikbaar als je wilt.",
    categorie: "interface",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "stepper.tsx",
    client: true,
    props: [
      {
        component: "Stepper",
        rijen: [
          { naam: "steps", type: "string[]", uitleg: "Namen van de stappen." },
          { naam: "current", type: "number", uitleg: "Huidige stap, vanaf 0." },
          { naam: "onStepClick", type: "(index: number) => void", uitleg: "Klikbare stappen." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["stappen", "voortgang", "checkout", "onboarding", "formulier"],
  },
  {
    slug: "rating",
    titel: "Rating",
    kort: "Een sterrenbeoordeling om in te vullen.",
    uitleg:
      "Sterren lichten op onder je muis, springen bij een klik en werken met pijltjestoetsen. Of alleen-lezen.",
    categorie: "interface",
    toegang: "gratis",
    toon: "245 158 11",
    nieuw: true,
    bestand: "rating.tsx",
    client: true,
    props: [
      {
        component: "Rating",
        rijen: [
          { naam: "value", type: "number", uitleg: "Gecontroleerde waarde." },
          { naam: "onChange", type: "(value: number) => void", uitleg: "Bij kiezen." },
          { naam: "max", type: "number", standaard: "5", uitleg: "Aantal sterren." },
          { naam: "readOnly", type: "boolean", standaard: "false", uitleg: "Alleen tonen." },
          { naam: "size", type: "number", standaard: "28", uitleg: "Maat in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["sterren", "beoordeling", "review", "feedback", "formulier"],
  },
  {
    slug: "otp-input",
    titel: "OTP Input",
    kort: "Vakjes voor een verificatiecode, plakken werkt.",
    uitleg:
      "Springt vanzelf door, plakken van de hele code werkt, Backspace gaat terug. Met code-aanvulling van je telefoon.",
    categorie: "formulieren",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "otp-input.tsx",
    client: true,
    props: [
      {
        component: "OtpInput",
        rijen: [
          { naam: "length", type: "number", standaard: "6", uitleg: "Aantal vakjes." },
          { naam: "onChange", type: "(code: string) => void", uitleg: "Bij elke wijziging." },
          { naam: "onComplete", type: "(code: string) => void", uitleg: "Als alles is ingevuld." },
          { naam: "numeric", type: "boolean", standaard: "true", uitleg: "Alleen cijfers." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["code", "verificatie", "2fa", "inloggen", "formulier"],
  },
  {
    slug: "file-upload",
    titel: "File Upload",
    kort: "Een sleepvak met een nette bestandenlijst.",
    uitleg:
      "De rand gaat lopen als je iets eroverheen sleept; gekozen bestanden komen in een lijst met soort en grootte.",
    categorie: "formulieren",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "file-upload.tsx",
    client: true,
    props: [
      {
        component: "FileUpload",
        rijen: [
          { naam: "onFiles", type: "(files: File[]) => void", uitleg: "Bij wijziging." },
          { naam: "accept", type: "string", uitleg: "Toegestane soorten." },
          { naam: "multiple", type: "boolean", standaard: "true", uitleg: "Meerdere bestanden." },
          { naam: "maxSizeMb", type: "number", standaard: "10", uitleg: "Maximum per bestand." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["upload", "bestanden", "slepen", "drag and drop", "formulier"],
  },
  {
    slug: "range-slider",
    titel: "Range Slider",
    kort: "Een schuifregelaar met waardeballon.",
    uitleg:
      "Gevulde baan, een greep die groeit en een ballon met de waarde. Op de echte range-input, dus toegankelijk.",
    categorie: "formulieren",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "range-slider.tsx",
    client: true,
    props: [
      {
        component: "RangeSlider",
        rijen: [
          { naam: "label", type: "string", uitleg: "Toegankelijke naam." },
          { naam: "value", type: "number", uitleg: "Gecontroleerde waarde." },
          { naam: "onValueChange", type: "(value: number) => void", uitleg: "Bij wijziging." },
          { naam: "min", type: "number", standaard: "0", uitleg: "Minimum." },
          { naam: "max", type: "number", standaard: "100", uitleg: "Maximum." },
          { naam: "format", type: "(value: number) => string", uitleg: "Opmaak van de waarde." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["slider", "bereik", "budget", "formulier", "schuif"],
  },
  {
    slug: "search-bar",
    titel: "Search Bar",
    kort: "Een zoekveld met suggesties en markering.",
    uitleg:
      "Licht op bij focus, toont meteen suggesties met de gezochte letters vet. Pijltjes, Enter en Esc werken.",
    categorie: "formulieren",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "search-bar.tsx",
    client: true,
    props: [
      {
        component: "SearchBar",
        rijen: [
          { naam: "suggestions", type: "string[]", uitleg: "Suggesties." },
          { naam: "placeholder", type: "string", standaard: "\"Zoeken…\"", uitleg: "Plaatshouder." },
          { naam: "onSelect", type: "(value: string) => void", uitleg: "Bij kiezen." },
          { naam: "shortcut", type: "string", uitleg: "Sneltoets-hint." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["zoeken", "suggesties", "autocomplete", "formulier", "combobox"],
  },
  {
    slug: "floating-input",
    titel: "Floating Input",
    kort: "Een veld waarvan het label naar boven schuift.",
    uitleg:
      "Het label begint in het veld en schuift bij focus of invoer naar boven. Met icoon, hulptekst en foutmelding.",
    categorie: "formulieren",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "floating-input.tsx",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "FloatingInput",
        rijen: [
          { naam: "label", type: "string", uitleg: "Label." },
          { naam: "icon", type: "ReactNode", uitleg: "Icoon." },
          { naam: "hint", type: "string", uitleg: "Hulptekst." },
          { naam: "error", type: "string", uitleg: "Foutmelding." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["invoer", "label", "formulier", "veld", "validatie"],
  },
  {
    slug: "choice-cards",
    titel: "Choice Cards",
    kort: "Keuzes als kaarten met een vinkje.",
    uitleg:
      "Keuzes met icoon, titel en uitleg in plaats van rondjes; één of meerdere tegelijk, toegankelijk.",
    categorie: "formulieren",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "choice-cards.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "ChoiceCards",
        rijen: [
          { naam: "options", type: "ChoiceOption[]", uitleg: "Keuzes: value, title, description en icon." },
          { naam: "multiple", type: "boolean", standaard: "false", uitleg: "Meerdere tegelijk." },
          { naam: "onChange", type: "(values: string[]) => void", uitleg: "Bij wijziging." },
          { naam: "label", type: "string", uitleg: "Toegankelijke naam." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["keuze", "radio", "checkbox", "formulier", "kaarten"],
  },
  {
    slug: "hero-section",
    titel: "Hero Section",
    kort: "Een complete hero met productvenster.",
    uitleg:
      "Label, kop met een woord in kleur, uitleg, twee knoppen, social proof en een productvenster van pure CSS.",
    categorie: "secties",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "hero-section.tsx",
    client: false,
    props: [
      {
        component: "HeroSection",
        rijen: [
          { naam: "title", type: "string", uitleg: "Kop." },
          { naam: "highlight", type: "string", uitleg: "Stuk in kleur." },
          { naam: "subtitle", type: "string", uitleg: "Uitleg." },
          { naam: "primary", type: "{ label: string; href: string }", uitleg: "Hoofdknop." },
          { naam: "secondary", type: "{ label: string; href: string }", uitleg: "Tweede knop." },
          { naam: "badge", type: "string", uitleg: "Label." },
          { naam: "proof", type: "string", uitleg: "Social proof." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["hero", "landing", "kop", "sectie", "startpagina"],
  },
  {
    slug: "pricing-table",
    titel: "Pricing Table",
    kort: "Een prijstabel met maand/jaar-schakelaar.",
    uitleg:
      "De bedragen wisselen soepel bij maand of jaar en één pakket is uitgelicht. Van één tot vier kolommen.",
    categorie: "secties",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "pricing-table.tsx",
    client: true,
    props: [
      {
        component: "PricingTable",
        rijen: [
          { naam: "tiers", type: "PricingTier[]", uitleg: "Pakketten: name, monthly, yearly, features, cta." },
          { naam: "currency", type: "string", standaard: "\"€\"", uitleg: "Valuta." },
          { naam: "yearlyNote", type: "string", standaard: "\"2 maanden gratis\"", uitleg: "Label bij jaarlijks." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["prijzen", "pakketten", "abonnement", "sectie", "saas"],
  },
  {
    slug: "feature-grid",
    titel: "Feature Grid",
    kort: "Een sectie met kenmerken, de eerste uitgelicht.",
    uitleg:
      "Kop en een raster van kenmerken met icoon, titel en tekst; de eerste groot uitgelicht.",
    categorie: "secties",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "feature-grid.tsx",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "FeatureGrid",
        rijen: [
          { naam: "title", type: "string", uitleg: "Kop." },
          { naam: "eyebrow", type: "string", uitleg: "Label erboven." },
          { naam: "subtitle", type: "string", uitleg: "Uitleg." },
          { naam: "features", type: "FeatureGridItem[]", uitleg: "Kenmerken." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Accentkleur." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["kenmerken", "features", "raster", "sectie", "bento"],
  },
  {
    slug: "cta-section",
    titel: "CTA Section",
    kort: "De afsluiter met gloed, raster en twee knoppen.",
    uitleg:
      "Een diep vlak met een gloed van kleur, een raster, een stevige kop en twee knoppen.",
    categorie: "secties",
    toegang: "gratis",
    toon: "99 102 241",
    nieuw: true,
    bestand: "cta-section.tsx",
    client: false,
    props: [
      {
        component: "CtaSection",
        rijen: [
          { naam: "title", type: "string", uitleg: "Kop." },
          { naam: "subtitle", type: "string", uitleg: "Uitleg." },
          { naam: "primary", type: "{ label: string; href: string }", uitleg: "Hoofdknop." },
          { naam: "secondary", type: "{ label: string; href: string }", uitleg: "Tweede knop." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["cta", "afsluiter", "conversie", "sectie", "band"],
  },
  {
    slug: "logo-cloud",
    titel: "Logo Cloud",
    kort: "Logo's die grijs staan en bij hover oplichten.",
    uitleg:
      "Een raster van klantlogo's, rustig grijs en in kleur bij hover. Afbeeldingen of tekst-woordmerken.",
    categorie: "secties",
    toegang: "gratis",
    toon: "163 163 163",
    nieuw: true,
    bestand: "logo-cloud.tsx",
    client: false,
    props: [
      {
        component: "LogoCloud",
        rijen: [
          { naam: "logos", type: "LogoCloudItem[]", uitleg: "Logo's: name en src." },
          { naam: "title", type: "string", standaard: "\"Vertrouwd door groeiende merken\"", uitleg: "Kop." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["logo's", "klanten", "social proof", "sectie", "merken"],
  },
  {
    slug: "stats-section",
    titel: "Stats Section",
    kort: "Een band met kerncijfers en toelichting.",
    uitleg:
      "Groot getal, label en toelichting, gescheiden door fijne lijnen. Combineer met NumberTicker voor beweging.",
    categorie: "secties",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "stats-section.tsx",
    client: false,
    props: [
      {
        component: "StatsSection",
        rijen: [
          { naam: "stats", type: "StatItem[]", uitleg: "Cijfers: value, label en note." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Accentkleur." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["cijfers", "statistieken", "resultaten", "sectie", "kpi"],
  },
  {
    slug: "newsletter-section",
    titel: "Newsletter Section",
    kort: "Een aanmeldblok met veld en knop in één pil.",
    uitleg:
      "Veld en knop in één pil, een korte belofte en een nette bevestiging. Koppel je eigen mailtool.",
    categorie: "secties",
    toegang: "all-access",
    toon: "99 102 241",
    nieuw: true,
    bestand: "newsletter-section.tsx",
    client: true,
    props: [
      {
        component: "NewsletterSection",
        rijen: [
          { naam: "title", type: "string", uitleg: "Kop." },
          { naam: "subtitle", type: "string", uitleg: "Uitleg." },
          { naam: "onSubscribe", type: "(email: string) => Promise<unknown> | void", uitleg: "Aanmelden." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["nieuwsbrief", "aanmelden", "e-mail", "sectie", "leads"],
  },
  {
    slug: "footer-section",
    titel: "Footer Section",
    kort: "Een complete footer met kolommen en onderbalk.",
    uitleg:
      "Merk en korte zin, kolommen met links en een onderbalk met copyright en juridische links.",
    categorie: "secties",
    toegang: "gratis",
    toon: "163 163 163",
    nieuw: true,
    bestand: "footer-section.tsx",
    client: false,
    props: [
      {
        component: "FooterSection",
        rijen: [
          { naam: "brand", type: "ReactNode", uitleg: "Merk." },
          { naam: "tagline", type: "string", uitleg: "Korte zin." },
          { naam: "columns", type: "FooterColumn[]", uitleg: "Kolommen met links." },
          { naam: "legal", type: "{ label: string; href: string }[]", uitleg: "Juridische links." },
          { naam: "copyright", type: "string", uitleg: "Copyright-regel." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["footer", "navigatie", "links", "sectie", "onderkant"],
  },
  {
    slug: "mesh-gradient",
    titel: "Mesh Gradient",
    kort: "Kleurvlekken die traag door elkaar drijven, met filmkorrel.",
    uitleg:
      "Vier zachte kleurvlekken die traag door elkaar drijven, met een vleugje filmkorrel erover: de rijke, levende achtergrond van moderne productsites. Puur CSS, staat stil bij beweging verminderen.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "168 85 247",
    bestand: "mesh-gradient.tsx",
    css: "mesh-gradient.css",
    client: false,
    props: [
      {
        component: "MeshGradient",
        rijen: [
          { naam: "colors", type: "string[]", standaard: "[\"#6366f1\", \"#ec4899\", \"#22d3ee\", \"#f59e0b\"]", uitleg: "Tot vier kleuren voor de vlekken." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Snelheid: 2 is twee keer zo snel." },
          { naam: "grain", type: "boolean", standaard: "true", uitleg: "Filmkorrel over het verloop." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["verloop", "mesh", "kleur", "korrel", "hero"],
  },
  {
    slug: "command-palette",
    titel: "Command Palette",
    kort: "Een ⌘K-menu om te zoeken en snel te navigeren.",
    uitleg:
      "Zoeken in groepen opdrachten, kiezen met de pijltjes, Enter om uit te voeren en Esc om te sluiten. Opent met ⌘K of Ctrl+K, of staat vast in de pagina met inline. Toegankelijk als combobox met listbox.",
    categorie: "interface",
    toegang: "all-access",
    toon: "148 163 184",
    bestand: "command-palette.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "CommandPalette",
        rijen: [
          { naam: "groups", type: "CommandGroup[]", uitleg: "Groepen met opdrachten (label, icon, shortcut, onSelect)." },
          { naam: "open", type: "boolean", uitleg: "Gecontroleerd open of dicht." },
          { naam: "onOpenChange", type: "(open: boolean) => void", uitleg: "Bij openen of sluiten." },
          { naam: "inline", type: "boolean", standaard: "false", uitleg: "Altijd zichtbaar, zonder overlay." },
          { naam: "placeholder", type: "string", standaard: "\"Zoek een opdracht…\"", uitleg: "Tekst in het zoekveld." },
          { naam: "className", type: "string", uitleg: "Extra klassen voor het paneel." },
        ],
      },
    ],
    trefwoorden: ["zoeken", "cmdk", "menu", "sneltoets", "navigatie"],
  },
  {
    slug: "stat-card",
    titel: "Stat Card",
    kort: "Een KPI-kaart met een sparkline die zichzelf tekent.",
    uitleg:
      "Label, getal, verschil in groen of rood en een vloeiende sparkline die zichzelf tekent. Geef een reeks getallen mee; de lijn schaalt mee. Puur SVG en CSS, ook als servercomponent.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "16 185 129",
    bestand: "stat-card.tsx",
    css: "stat-card.css",
    client: false,
    props: [
      {
        component: "StatCard",
        rijen: [
          { naam: "label", type: "string", uitleg: "Wat het getal is." },
          { naam: "value", type: "ReactNode", uitleg: "Het getal, al opgemaakt (of een NumberTicker)." },
          { naam: "delta", type: "number", uitleg: "Verschil in procent, bijvoorbeeld 12.4 of -3." },
          { naam: "deltaLabel", type: "string", standaard: "\"t.o.v. vorige periode\"", uitleg: "Tekst onder het verschil." },
          { naam: "data", type: "number[]", uitleg: "De reeks voor de sparkline." },
          { naam: "color", type: "string", standaard: "\"#10b981\"", uitleg: "Kleur van de lijn." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["kpi", "dashboard", "grafiek", "sparkline", "statistiek"],
  },
  {
    slug: "letter-pull-up",
    titel: "Letter Pull Up",
    kort: "Een kop die letter voor letter omhoog schuift in beeld.",
    uitleg:
      "Elke letter schuift van onder een rand omhoog zodra de kop in beeld komt. Woorden breken netjes af en schermlezers horen de hele zin in één keer. Bij beweging verminderen staat de tekst er meteen.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "129 140 248",
    bestand: "letter-pull-up.tsx",
    css: "letter-pull-up.css",
    client: true,
    props: [
      {
        component: "LetterPullUp",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "stagger", type: "number", standaard: "28", uitleg: "Tijd tussen twee letters in ms." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Wachttijd in ms na in beeld komen." },
          { naam: "as", type: "\"h1\" | \"h2\" | \"h3\" | \"p\"", standaard: "\"h1\"", uitleg: "Het element." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["letters", "kop", "intro", "animatie", "hero"],
  },
  {
    slug: "reveal-card",
    titel: "Reveal Card",
    kort: "Een tweede laag die als een cirkel openvouwt vanaf je muis.",
    uitleg:
      "Een kaart met een tweede laag die als een cirkel openvouwt vanaf de plek waar je muis binnenkomt. Voor een voor en na, een prijs achter een teaser of extra uitleg. Werkt ook met het toetsenbord.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "244 63 94",
    bestand: "reveal-card.tsx",
    client: true,
    props: [
      {
        component: "RevealCard",
        rijen: [
          { naam: "base", type: "ReactNode", uitleg: "De laag die je eerst ziet." },
          { naam: "reveal", type: "ReactNode", uitleg: "De laag die openvouwt." },
          { naam: "duration", type: "number", standaard: "700", uitleg: "Duur van het openvouwen in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["onthullen", "voor en na", "hover", "clip-path", "kaart"],
  },
  {
    slug: "starfield",
    titel: "Starfield",
    kort: "Sterren die op je af komen, met warpsnelheid bij hover.",
    uitleg:
      "Sterren die vanuit het midden op je af komen, alsof je door de ruimte reist; bij hover gaat het even op warpsnelheid. Eén canvas, scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "99 102 241",
    bestand: "starfield.tsx",
    client: true,
    props: [
      {
        component: "Starfield",
        rijen: [
          { naam: "count", type: "number", standaard: "420", uitleg: "Aantal sterren." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Basissnelheid." },
          { naam: "color", type: "string", standaard: "\"#ffffff\"", uitleg: "Kleur van de sterren." },
          { naam: "warpOnHover", type: "boolean", standaard: "true", uitleg: "Versnel bij hover." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["sterren", "ruimte", "warp", "canvas", "hero"],
  },
  {
    slug: "animated-tabs",
    titel: "Animated Tabs",
    kort: "Tabs met een pil die soepel naar je keuze glijdt.",
    uitleg:
      "Een pil die soepel naar de gekozen tab glijdt en panelen die zacht invloeien. Volledig toegankelijk: pijltjestoetsen, Home en End en de juiste ARIA-rollen.",
    categorie: "interface",
    toegang: "gratis",
    toon: "99 102 241",
    bestand: "animated-tabs.tsx",
    client: true,
    props: [
      {
        component: "AnimatedTabs",
        rijen: [
          { naam: "tabs", type: "AnimatedTab[]", uitleg: "De tabs: id, label en content." },
          { naam: "defaultTab", type: "string", uitleg: "De tab die eerst open staat." },
          { naam: "onChange", type: "(id: string) => void", uitleg: "Bij het wisselen van tab." },
          { naam: "listClassName", type: "string", uitleg: "Klassen voor de rij met tabs." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["tabs", "navigatie", "pil", "segment", "toegankelijk"],
  },
  {
    slug: "toggle-switch",
    titel: "Toggle Switch",
    kort: "Een schakelaar met een verende knop en iconen.",
    uitleg:
      "Een knop die verend overschiet, een kleur die meeloopt en optioneel iconen in de knop. Toegankelijk als role=\"switch\", met of zonder eigen state.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "16 185 129",
    bestand: "toggle-switch.tsx",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "ToggleSwitch",
        rijen: [
          { naam: "checked", type: "boolean", uitleg: "Gecontroleerde stand." },
          { naam: "defaultChecked", type: "boolean", standaard: "false", uitleg: "Beginstand zonder eigen state." },
          { naam: "onCheckedChange", type: "(checked: boolean) => void", uitleg: "Bij omzetten." },
          { naam: "label", type: "string", uitleg: "Toegankelijke naam." },
          { naam: "size", type: "\"sm\" | \"md\" | \"lg\"", standaard: "\"md\"", uitleg: "Maat." },
          { naam: "color", type: "string", standaard: "\"#10b981\"", uitleg: "Kleur als hij aan staat." },
          { naam: "icons", type: "[ReactNode, ReactNode]", uitleg: "Inhoud van de knop: uit en aan." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["schakelaar", "switch", "instellingen", "aan uit", "formulier"],
  },
  {
    slug: "countdown",
    titel: "Countdown",
    kort: "Aftellen naar een datum, met cijfers die zacht vallen.",
    uitleg:
      "Vier tegels (dagen, uren, minuten, seconden) waarin elk nieuw cijfer zacht op zijn plek valt. Voor lanceringen, acties en webinars; roept onComplete aan als de tijd om is.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "239 68 68",
    bestand: "countdown.tsx",
    css: "countdown.css",
    client: true,
    props: [
      {
        component: "Countdown",
        rijen: [
          { naam: "target", type: "Date | string | number", uitleg: "Het moment waar naartoe wordt geteld." },
          { naam: "labels", type: "[string, string, string, string]", standaard: "[\"dagen\", \"uren\", \"minuten\", \"seconden\"]", uitleg: "De vier labels." },
          { naam: "onComplete", type: "() => void", uitleg: "Eén keer aangeroepen als de tijd om is." },
          { naam: "tileClassName", type: "string", uitleg: "Klassen per tegel." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["aftellen", "timer", "actie", "lancering", "webinar"],
  },
  {
    slug: "wavy-background",
    titel: "Wavy Background",
    kort: "Zachte lagen golven die traag over elkaar deinen.",
    uitleg:
      "Lagen zachte golven die traag over elkaar heen deinen, getekend op één canvas. Scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen. Zet je content er gewoon in.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "56 189 248",
    bestand: "wavy-background.tsx",
    client: true,
    props: [
      {
        component: "WavyBackground",
        rijen: [
          { naam: "colors", type: "string[]", standaard: "[\"#38bdf8\", \"#818cf8\", \"#c084fc\", \"#e879f9\", \"#22d3ee\"]", uitleg: "Kleur per golf." },
          { naam: "waveWidth", type: "number", standaard: "50", uitleg: "Dikte van een golf in px." },
          { naam: "blur", type: "number", standaard: "10", uitleg: "Vervaging in px." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Snelheid." },
          { naam: "waveOpacity", type: "number", standaard: "0.5", uitleg: "Doorzichtigheid, van 0 tot 1." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["golven", "canvas", "hero", "beweging", "licht"],
  },
  {
    slug: "flip-card",
    titel: "Flip Card",
    kort: "Een kaart met een voor- en achterkant die in 3D omdraait.",
    uitleg:
      "Draait in 3D om: bij hover met de muis, met een tik op telefoon en met Enter of spatie op het toetsenbord. Geef de kaart een vaste maat via className.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "14 165 233",
    bestand: "flip-card.tsx",
    client: true,
    props: [
      {
        component: "FlipCard",
        rijen: [
          { naam: "front", type: "ReactNode", uitleg: "De voorkant." },
          { naam: "back", type: "ReactNode", uitleg: "De achterkant." },
          { naam: "flipOnHover", type: "boolean", standaard: "true", uitleg: "Draai bij hover met de muis." },
          { naam: "direction", type: "\"horizontal\" | \"vertical\"", standaard: "\"horizontal\"", uitleg: "Om welke as hij draait." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["omdraaien", "3d", "kaart", "prijs", "hover"],
  },
  {
    slug: "timeline",
    titel: "Timeline",
    kort: "Een tijdlijn die zich vult terwijl je scrolt.",
    uitleg:
      "De lijn vult zich terwijl je scrolt en elk punt licht op zodra je erlangs komt. Werkt in de pagina én in een eigen scrollvak. Voor roadmaps, werkwijzen en ons verhaal.",
    categorie: "interface",
    toegang: "all-access",
    toon: "168 85 247",
    bestand: "timeline.tsx",
    client: true,
    props: [
      {
        component: "Timeline",
        rijen: [
          { naam: "items", type: "TimelineItem[]", uitleg: "De stappen: date, title en text." },
          { naam: "color", type: "string", standaard: "\"#a855f7\"", uitleg: "Kleur van de lijn en de punten." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["tijdlijn", "roadmap", "werkwijze", "scroll", "stappen"],
  },
  {
    slug: "gradient-text",
    titel: "Gradient Text",
    kort: "Een kleurverloop dat traag door de letters stroomt.",
    uitleg:
      "Tekst met een kleurverloop dat traag door de letters stroomt. Werkt op elk element en blijft gewone, selecteerbare tekst. Staat stil bij beweging verminderen.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "236 72 153",
    bestand: "gradient-text.tsx",
    css: "gradient-text.css",
    client: false,
    props: [
      {
        component: "GradientText",
        rijen: [
          { naam: "colors", type: "string[]", standaard: "[\"#6366f1\", \"#ec4899\", \"#f59e0b\", \"#22d3ee\"]", uitleg: "De kleuren van het verloop." },
          { naam: "duration", type: "number", standaard: "6", uitleg: "Seconden per golf." },
          { naam: "as", type: "\"span\" | \"h1\" | \"h2\" | \"h3\" | \"p\"", standaard: "\"span\"", uitleg: "Het element." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["verloop", "kop", "kleur", "tekst", "animatie"],
  },
  {
    slug: "pulse-button",
    titel: "Pulse Button",
    kort: "Je hoofdknop met ringen die rustig uitdijen.",
    uitleg:
      "Twee ringen die rustig uitdijen en een zachte gloed eronder: je belangrijkste knop valt op zonder te knipperen. Kleur instelbaar, puur CSS en stil bij beweging verminderen.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "249 115 22",
    bestand: "pulse-button.tsx",
    css: "pulse-button.css",
    client: false,
    props: [
      {
        component: "PulseButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#f97316\"", uitleg: "Kleur van de knop en de ringen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["cta", "puls", "ring", "aandacht", "knop"],
  },
  {
    slug: "team-card",
    titel: "Team Card",
    kort: "Een profielkaart met een ring van kleurlicht om de avatar.",
    uitleg:
      "Avatar met een ring van kleurlicht die bij hover gaat draaien, naam, rol, korte bio en links. Zonder foto worden het initialen. Voor teams, sprekers en over-ons-pagina's.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "245 158 11",
    bestand: "team-card.tsx",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "TeamCard",
        rijen: [
          { naam: "name", type: "string", uitleg: "Naam." },
          { naam: "role", type: "string", uitleg: "Rol of functie." },
          { naam: "bio", type: "string", uitleg: "Korte bio." },
          { naam: "image", type: "string", uitleg: "Foto (url); anders initialen." },
          { naam: "color", type: "string", standaard: "\"#f59e0b\"", uitleg: "Kleur van de ring en de gloed." },
          { naam: "links", type: "TeamCardLink[]", standaard: "[]", uitleg: "Links met label, href en icon." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["team", "profiel", "avatar", "over ons", "spreker"],
  },
  {
    slug: "accordion",
    titel: "Accordion",
    kort: "Vragen die soepel openvouwen tot precies hun hoogte.",
    uitleg:
      "Openvouwen tot precies de hoogte van de inhoud, zonder vaste maxima, met een plus die een min wordt. Eén tegelijk open of meerdere; toegankelijk met de juiste ARIA en het toetsenbord.",
    categorie: "interface",
    toegang: "all-access",
    toon: "14 165 233",
    bestand: "accordion.tsx",
    client: true,
    props: [
      {
        component: "Accordion",
        rijen: [
          { naam: "items", type: "AccordionItem[]", uitleg: "De items: id, title en content." },
          { naam: "type", type: "\"single\" | \"multiple\"", standaard: "\"single\"", uitleg: "Eén of meerdere tegelijk open." },
          { naam: "defaultOpen", type: "string[]", standaard: "[]", uitleg: "Welke items eerst open staan." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["faq", "vragen", "inklappen", "accordeon", "toegankelijk"],
  },
  {
    slug: "dot-pattern",
    titel: "Dot Pattern",
    kort: "Een fijn stippenraster dat naar de randen vervaagt.",
    uitleg:
      "Een SVG-patroon van stippen dat naar de randen vervaagt, met optioneel een zachte gloed in het midden. Scherp op elk scherm, zonder JavaScript en zonder plaatjes.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "148 163 184",
    bestand: "dot-pattern.tsx",
    client: false,
    props: [
      {
        component: "DotPattern",
        rijen: [
          { naam: "gap", type: "number", standaard: "18", uitleg: "Afstand tussen de stippen in px." },
          { naam: "radius", type: "number", standaard: "1", uitleg: "Straal van een stip in px." },
          { naam: "fade", type: "boolean", standaard: "true", uitleg: "Vervaag naar de randen." },
          { naam: "glow", type: "string", uitleg: "Kleur van de gloed in het midden." },
          { naam: "dotClassName", type: "string", uitleg: "Klassen voor de stippen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["stippen", "raster", "patroon", "hero", "subtiel"],
  },
  {
    slug: "arrow-button",
    titel: "Arrow Button",
    kort: "Een pijlvlak dat bij hover uitgroeit tot de hele knop.",
    uitleg:
      "Een rond pijlvlak dat bij hover uitgroeit tot de hele knop, terwijl de tekst van kleur wisselt en de pijl doorschiet. Puur CSS; als <button>, of als link met href.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "59 130 246",
    bestand: "arrow-button.tsx",
    client: false,
    props: [
      {
        component: "ArrowButton",
        rijen: [
          { naam: "variant", type: "\"dark\" | \"light\"", standaard: "\"dark\"", uitleg: "Donker of licht." },
          { naam: "href", type: "string", uitleg: "Maakt er een link van." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "pijl", "cta", "hover", "link"],
  },
  {
    slug: "spotlight-text",
    titel: "Spotlight Text",
    kort: "Een kop waar een lichtbundel overheen glijdt.",
    uitleg:
      "Een grote, ingetogen kop die oplicht waar je muis is. Zonder muis zwerft het licht vanzelf rustig heen en weer.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "250 204 21",
    bestand: "spotlight-text.tsx",
    client: true,
    props: [
      {
        component: "SpotlightText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst." },
          { naam: "radius", type: "number", standaard: "160", uitleg: "Straal van de lichtbundel in px." },
          { naam: "highlightClassName", type: "string", uitleg: "Klassen voor de opgelichte tekst." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["spotlight", "licht", "kop", "muis", "masker"],
  },
  {
    slug: "avatar-stack",
    titel: "Avatar Stack",
    kort: "Avatars die overlappen en bij hover uit elkaar waaieren.",
    uitleg:
      "Overlappende avatars die bij hover uit elkaar waaieren, met de naam als tooltip en een +n-bolletje voor de rest. Voor social proof bij je CTA of het team in een kaart. Puur CSS.",
    categorie: "interface",
    toegang: "gratis",
    toon: "244 114 182",
    bestand: "avatar-stack.tsx",
    client: false,
    props: [
      {
        component: "AvatarStack",
        rijen: [
          { naam: "people", type: "AvatarPersoon[]", uitleg: "Mensen: name, src en color." },
          { naam: "max", type: "number", standaard: "5", uitleg: "Hoeveel er zichtbaar zijn." },
          { naam: "size", type: "number", standaard: "44", uitleg: "Doorsnede in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["avatars", "team", "social proof", "gebruikers", "groep"],
  },
  {
    slug: "copy-button",
    titel: "Copy Button",
    kort: "Kopieert naar het klembord en morpht naar een vinkje.",
    uitleg:
      "Kopieert tekst naar het klembord; het icoon morpht naar een vinkje en schermlezers horen Gekopieerd. Voor installatieregels, kortingscodes en API-sleutels.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "34 197 94",
    bestand: "copy-button.tsx",
    client: true,
    props: [
      {
        component: "CopyButton",
        rijen: [
          { naam: "value", type: "string", uitleg: "De tekst die gekopieerd wordt." },
          { naam: "label", type: "string", uitleg: "Tekst naast het icoon." },
          { naam: "copiedLabel", type: "string", standaard: "\"Gekopieerd\"", uitleg: "Tekst na het kopiëren." },
          { naam: "onCopy", type: "(value: string) => void", uitleg: "Na kopiëren." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["kopiëren", "klembord", "code", "kortingscode", "docs"],
  },
  {
    slug: "scroll-progress",
    titel: "Scroll Progress",
    kort: "Een balk die meeloopt met hoe ver je gelezen hebt.",
    uitleg:
      "Een dunne balk met een gloed aan de kop die meeloopt met hoe ver je gelezen hebt. Volgt de pagina of een eigen scrollvak.",
    categorie: "interface",
    toegang: "all-access",
    toon: "56 189 248",
    bestand: "scroll-progress.tsx",
    client: true,
    props: [
      {
        component: "ScrollProgress",
        rijen: [
          { naam: "target", type: "RefObject<HTMLElement | null>", uitleg: "Een eigen scrollvak; anders de pagina." },
          { naam: "colors", type: "string[]", standaard: "[\"#38bdf8\", \"#818cf8\", \"#e879f9\"]", uitleg: "Kleuren van de balk." },
          { naam: "height", type: "number", standaard: "3", uitleg: "Dikte in px." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["voortgang", "lezen", "blog", "scroll", "balk"],
  },
  {
    slug: "sparkles",
    titel: "Sparkles",
    kort: "Een veld vol fonkelende sterren dat langzaam opstijgt.",
    uitleg:
      "Honderden deeltjes die fonkelen en opstijgen, getekend op één canvas in plaats van honderden elementen. Scherp op elk scherm, pauzeert buiten beeld en staat stil bij beweging verminderen.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "129 140 248",
    bestand: "sparkles.tsx",
    client: true,
    props: [
      {
        component: "Sparkles",
        rijen: [
          { naam: "density", type: "number", standaard: "0.5", uitleg: "Deeltjes per 1.000 px²." },
          { naam: "color", type: "string", standaard: '"#ffffff"', uitleg: "Kleur van de deeltjes." },
          { naam: "minSize", type: "number", standaard: "0.4", uitleg: "Kleinste straal in px." },
          { naam: "maxSize", type: "number", standaard: "1.5", uitleg: "Grootste straal in px." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Snelheid van opstijgen en fonkelen." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["sterren", "deeltjes", "canvas", "glitter", "hero"],
  },
  {
    slug: "retro-grid",
    titel: "Retro Grid",
    kort: "Een raster dat in perspectief naar je toe rolt, met een gloeiende horizon.",
    uitleg:
      "Een synthwave-vloer die eindeloos naar je toe rolt, met een lichtende horizon in je eigen kleur. Puur CSS; zet je content er gewoon in.",
    categorie: "achtergronden",
    toegang: "gratis",
    toon: "236 72 153",
    bestand: "retro-grid.tsx",
    css: "retro-grid.css",
    client: false,
    props: [
      {
        component: "RetroGrid",
        rijen: [
          { naam: "angle", type: "number", standaard: "72", uitleg: "Kanteling van de vloer in graden." },
          { naam: "cellSize", type: "number", standaard: "56", uitleg: "Grootte van een rastervak in px." },
          { naam: "glow", type: "string", standaard: '"#ec4899"', uitleg: "Kleur van de horizon." },
          { naam: "speed", type: "number", standaard: "1.4", uitleg: "Seconden per vak; lager is sneller." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["retro", "synthwave", "raster", "perspectief", "achtergrond"],
  },
  {
    slug: "light-beams",
    titel: "Light Beams",
    kort: "Lichtstralen die langs een raster naar beneden vallen.",
    uitleg:
      "Stralen die elk op hun eigen tempo langs de lijnen van een raster vallen, met een zachte gloed. Een technische, levende achtergrond voor je product. Puur CSS.",
    categorie: "achtergronden",
    toegang: "all-access",
    toon: "34 211 238",
    bestand: "light-beams.tsx",
    css: "light-beams.css",
    client: false,
    props: [
      {
        component: "LightBeams",
        rijen: [
          { naam: "count", type: "number", standaard: "8", uitleg: "Aantal stralen." },
          { naam: "color", type: "string", standaard: '"#22d3ee"', uitleg: "Kleur van de stralen." },
          { naam: "duration", type: "number", standaard: "6", uitleg: "Gemiddelde duur van een val in seconden." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["stralen", "licht", "raster", "tech", "hero"],
  },
  {
    slug: "glow-card",
    titel: "Glow Card",
    kort: "Een kaart met een rand van draaiend kleurlicht en een halo.",
    uitleg:
      "Een rand van kleurlicht die rond blijft draaien, met een zachte halo erachter die bij hover opgloeit. Perfect om je populairste pakket uit te lichten. Puur CSS.",
    categorie: "kaarten",
    toegang: "gratis",
    toon: "236 72 153",
    bestand: "glow-card.tsx",
    css: "glow-card.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "GlowCard",
        rijen: [
          { naam: "colors", type: "string[]", standaard: '["#6366f1", "#ec4899", "#f59e0b", "#22d3ee"]', uitleg: "Kleuren van het licht." },
          { naam: "duration", type: "number", standaard: "6", uitleg: "Seconden per rondje." },
          { naam: "contentClassName", type: "string", uitleg: "Klassen voor het binnenvlak." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["kaart", "gloed", "prijs", "rand", "uitlichten"],
  },
  {
    slug: "card-stack",
    titel: "Card Stack",
    kort: "Een stapel kaarten waarvan steeds de voorste achteraan schuift.",
    uitleg:
      "Kaarten op een stapel; telkens schuift de voorste soepel achteraan en komt de volgende in beeld. Voor updates, reviews of kenmerken. Stopt zolang de muis erop staat.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "99 102 241",
    bestand: "card-stack.tsx",
    client: true,
    props: [
      {
        component: "CardStack",
        rijen: [
          { naam: "items", type: "React.ReactNode[]", uitleg: "De kaarten, van voor naar achter (verplicht)." },
          { naam: "interval", type: "number", standaard: "3200", uitleg: "Tijd per kaart in ms." },
          { naam: "offset", type: "number", standaard: "14", uitleg: "Afstand tussen de kaarten in px." },
          { naam: "scaleStep", type: "number", standaard: "0.06", uitleg: "Hoeveel kleiner elke kaart erachter is." },
          { naam: "cardClassName", type: "string", uitleg: "Klassen voor elke kaart." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["stapel", "kaarten", "updates", "carrousel", "reviews"],
  },
  {
    slug: "bento-grid",
    titel: "Bento Grid",
    kort: "Een bento-raster met kaarten die bij hover tot leven komen.",
    uitleg:
      "Kaarten van verschillende maten, elk met een eigen beeld of stukje interface als achtergrond. Bij hover zoomt het beeld in, schuift de tekst omhoog en verschijnt de link.",
    categorie: "kaarten",
    toegang: "all-access",
    toon: "16 185 129",
    bestand: "bento-grid.tsx",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      { component: "BentoGrid", rijen: [KLASSE] },
      {
        component: "BentoCard",
        rijen: [
          { naam: "name", type: "string", uitleg: "Titel van de kaart (verplicht)." },
          { naam: "description", type: "string", uitleg: "Korte uitleg (verplicht)." },
          { naam: "icon", type: "React.ReactNode", uitleg: "Icoon boven de titel." },
          { naam: "background", type: "React.ReactNode", uitleg: "Achtergrond: een beeld of stukje interface." },
          { naam: "href", type: "string", uitleg: "Link van de kaart." },
          { naam: "cta", type: "string", standaard: '"Meer weten"', uitleg: "Tekst van de link." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["bento", "raster", "features", "kaarten", "lay-out"],
  },
  {
    slug: "blur-reveal",
    titel: "Blur Reveal",
    kort: "Een zin die woord voor woord uit een waas tevoorschijn komt.",
    uitleg:
      "Zodra de tekst in beeld komt, wordt elk woord na elkaar scherp terwijl het omhoog schuift. Zonder JavaScript of met beweging verminderen staat de tekst er gewoon.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "168 85 247",
    bestand: "blur-reveal.tsx",
    css: "blur-reveal.css",
    client: true,
    props: [
      {
        component: "BlurReveal",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst die verschijnt (verplicht)." },
          { naam: "as", type: "React.ElementType", standaard: '"p"', uitleg: "Het element, bijvoorbeeld \"h2\"." },
          { naam: "stagger", type: "number", standaard: "70", uitleg: "Tijd tussen twee woorden in ms." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Wachttijd voor het eerste woord in ms." },
          { naam: "wordClassName", type: "string", uitleg: "Klassen voor elk woord." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["tekst", "onthullen", "scroll", "kop", "animatie"],
  },
  {
    slug: "scramble-text",
    titel: "Scramble Text",
    kort: "Tekst die zich letter voor letter ontcijfert.",
    uitleg:
      "Willekeurige tekens die één voor één op hun plek vallen, zodra de tekst in beeld komt of telkens bij hover. Schermlezers lezen meteen de echte tekst.",
    categorie: "tekst",
    toegang: "all-access",
    toon: "16 185 129",
    bestand: "scramble-text.tsx",
    client: true,
    props: [
      {
        component: "ScrambleText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst die tevoorschijn komt (verplicht)." },
          { naam: "duration", type: "number", standaard: "1200", uitleg: "Duur van het ontcijferen in ms." },
          { naam: "trigger", type: '"view" | "hover"', standaard: '"view"', uitleg: "Bij in beeld komen of bij hover." },
          { naam: "characters", type: "string", uitleg: "Tekens waaruit de ruis bestaat." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["tekst", "hacker", "ontcijferen", "terminal", "hover"],
  },
  {
    slug: "highlight-text",
    titel: "Highlight Text",
    kort: "Een markeerstift die over je belangrijkste woorden trekt.",
    uitleg:
      "Zodra het woord in beeld komt, trekt er een markering overheen, ook netjes over meerdere regels. Voor dat ene woord in je kop dat ertoe doet.",
    categorie: "tekst",
    toegang: "gratis",
    toon: "250 204 21",
    bestand: "highlight-text.tsx",
    client: true,
    props: [
      {
        component: "HighlightText",
        rijen: [
          { naam: "color", type: "string", standaard: '"rgb(250 204 21 / 0.55)"', uitleg: "Kleur van de markering." },
          { naam: "duration", type: "number", standaard: "900", uitleg: "Duur van het trekken in ms." },
          { naam: "delay", type: "number", standaard: "150", uitleg: "Wachttijd nadat het woord in beeld kwam, in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["markeren", "tekst", "kop", "nadruk", "highlight"],
  },
  {
    slug: "ripple-button",
    titel: "Ripple Button",
    kort: "Een knop met een kring van licht vanaf waar je klikt.",
    uitleg:
      "Een kring van licht die uitdijt vanaf de plek waar je klikt of tikt, met een zachte druk. Werkt met muis, touch en toetsenbord.",
    categorie: "knoppen",
    toegang: "gratis",
    toon: "99 102 241",
    bestand: "ripple-button.tsx",
    css: "ripple-button.css",
    client: true,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "RippleButton",
        rijen: [
          { naam: "rippleColor", type: "string", standaard: '"rgb(255 255 255 / 0.45)"', uitleg: "Kleur van de kring." },
          { naam: "duration", type: "number", standaard: "650", uitleg: "Duur van de kring in ms." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "klik", "ripple", "feedback", "button"],
  },
  {
    slug: "halo-button",
    titel: "Halo Button",
    kort: "Een knop met een draaiende lichtrand en een halo bij hover.",
    uitleg:
      "Een lichtrand die rond blijft draaien en een halo die bij hover opgloeit: voor die ene actie die niemand mag missen. Puur CSS.",
    categorie: "knoppen",
    toegang: "all-access",
    toon: "217 70 239",
    bestand: "halo-button.tsx",
    css: "halo-button.css",
    client: false,
    demoPakketten: ["lucide-react"],
    props: [
      {
        component: "HaloButton",
        rijen: [
          { naam: "colors", type: "string[]", standaard: '["#a855f7", "#22d3ee", "#f472b6"]', uitleg: "Kleuren van de lichtrand." },
          { naam: "duration", type: "number", standaard: "3", uitleg: "Seconden per rondje." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["knop", "rand", "gloed", "cta", "button"],
  },
  {
    slug: "compare-slider",
    titel: "Compare Slider",
    kort: "Voor en na naast elkaar, met een greep om te vergelijken.",
    uitleg:
      "Sleep de greep of gebruik de pijltjestoetsen om twee versies te vergelijken: een redesign, een bewerkte foto of twee ontwerpen. Met muis, touch en toetsenbord.",
    categorie: "beweging",
    toegang: "all-access",
    toon: "249 115 22",
    bestand: "compare-slider.tsx",
    client: true,
    props: [
      {
        component: "CompareSlider",
        rijen: [
          { naam: "before", type: "React.ReactNode", uitleg: "Het voor-beeld (verplicht)." },
          { naam: "after", type: "React.ReactNode", uitleg: "Het na-beeld (verplicht)." },
          { naam: "initial", type: "number", standaard: "50", uitleg: "Startpositie in procent." },
          { naam: "beforeLabel", type: "string", standaard: '"Voor"', uitleg: "Label linksboven." },
          { naam: "afterLabel", type: "string", standaard: '"Na"', uitleg: "Label rechtsboven." },
          KLASSE,
        ],
      },
    ],
    trefwoorden: ["voor", "na", "vergelijken", "slider", "redesign"],
  },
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
