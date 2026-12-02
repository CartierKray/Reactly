/**
 * lib/bibliotheek-docs.ts  (alleen server)
 *
 * De uitleg en de props-tabellen per component, voor de eigen pagina van een
 * component. Bewust apart van lib/bibliotheek.ts: die lijst gaat naar de
 * browser (overzicht, zoeken, zijbalk) en blijft zo klein, ook bij honderden
 * componenten. Voeg bij een nieuw component hier zijn uitleg en props toe.
 */

import type { PropRij } from "./bibliotheek";

export type OnderdeelDocs = {
  /** Uitleg bovenaan de pagina van het component. */
  uitleg: string;
  props: { component: string; rijen: PropRij[] }[];
};

const KLASSE: PropRij = { naam: "className", type: "string", uitleg: "Extra Tailwind-klassen." };

export const DOCS: Record<string, OnderdeelDocs> = {
  "phone-input": {
    uitleg:
      "Een telefoonveld met landkeuze (vlag en landcode) dat het nummer opmaakt terwijl je typt en een vinkje toont als het klopt. Nederland en België staan bovenaan; je krijgt het volledige nummer terug, zoals +31612345678.",
    props: [
      {
        component: "PhoneInput",
        rijen: [
          { naam: "label", type: "string", standaard: "\"Telefoonnummer\"", uitleg: "Label boven het veld." },
          { naam: "defaultCountry", type: "string", standaard: "\"NL\"", uitleg: "Landcode die eerst gekozen is." },
          { naam: "onChange", type: "(full: string, valid: boolean) => void", uitleg: "Het volledige nummer en of het klopt." },
          KLASSE,
        ],
      },
    ],
  },
  "signature-pad": {
    uitleg:
      "Een vak om met muis, vinger of stylus een handtekening te zetten, met vloeiende lijnen die dikker worden bij langzaam schrijven. Wissen en ongedaan maken; onChange geeft de handtekening als PNG.",
    props: [
      {
        component: "SignaturePad",
        rijen: [
          { naam: "label", type: "string", standaard: "\"Handtekening\"", uitleg: "Label boven het vak." },
          { naam: "color", type: "string", standaard: "\"#111827\"", uitleg: "Kleur van de inkt." },
          { naam: "onChange", type: "(dataUrl: string | null) => void", uitleg: "De handtekening als PNG, of null als het vak leeg is." },
          KLASSE,
        ],
      },
    ],
  },
  "multi-select": {
    uitleg:
      "Een keuzelijst waarin je meerdere opties aanvinkt: gekozen opties staan als labels in het veld, de lijst heeft een zoekveld en de knoppen Alles en Niets. Pijltjes, Enter en Escape werken.",
    props: [
      {
        component: "MultiSelect",
        rijen: [
          { naam: "options", type: "string[]", uitleg: "De opties (verplicht)." },
          { naam: "value / defaultValue", type: "string[]", standaard: "[]", uitleg: "De keuzes, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(value: string[]) => void", uitleg: "Na elke wijziging." },
          { naam: "label / placeholder", type: "string", uitleg: "Label en tekst zonder keuze." },
          KLASSE,
        ],
      },
    ],
  },
  "form-wizard": {
    uitleg:
      "Een formulier in stappen met genummerde stappen en een voortgangslijn. Volgende gaat pas als de stap klopt (geef per stap een controle mee), stappen schuiven zacht in en aan het eind krijg je alle antwoorden.",
    props: [
      {
        component: "FormWizard",
        rijen: [
          { naam: "steps", type: "{ title, content, validate? }[]", uitleg: "De stappen; velden met name-attributen (verplicht)." },
          { naam: "onComplete", type: "(data: Record<string, string>) => void", uitleg: "Alle antwoorden aan het eind." },
          KLASSE,
        ],
      },
    ],
  },
  "input-group": {
    uitleg:
      "Een invoerveld met iets ervoor of erachter: een euroteken, https://, .nl, een icoon of een knop. Eén rand en één focusring, zodat het als één veld voelt. Puur CSS.",
    props: [
      {
        component: "InputGroup",
        rijen: [
          { naam: "prefix / suffix", type: "ReactNode", uitleg: "Wat ervoor en erachter staat." },
          { naam: "label / hint", type: "string", uitleg: "Label boven en hint onder het veld." },
          { naam: "...props", type: "InputHTMLAttributes", uitleg: "Alle attributen van een input." },
          KLASSE,
        ],
      },
    ],
  },
  "toggle-chips": {
    uitleg:
      "Filters als ronde labels die je aan- en uitzet: een gekozen label wordt donker met een vinkje dat inschuift. Eén of meerdere tegelijk, met een teller en een wisknop.",
    props: [
      {
        component: "ToggleChips",
        rijen: [
          { naam: "options", type: "string[]", uitleg: "De labels (verplicht)." },
          { naam: "value / defaultValue", type: "string[]", standaard: "[]", uitleg: "De keuzes." },
          { naam: "onChange", type: "(value: string[]) => void", uitleg: "Na elke wijziging." },
          { naam: "single", type: "boolean", standaard: "false", uitleg: "Maar één tegelijk." },
          { naam: "label", type: "string", standaard: "\"Filters\"", uitleg: "Kop boven de labels." },
          KLASSE,
        ],
      },
    ],
  },
  "hero-split": {
    uitleg:
      "Een hero in twee delen: links label, grote kop, uitleg, twee knoppen en een rij cijfers; rechts je beeld met een zachte gloed en een zwevend badge. Op telefoons staat het beeld onder de tekst.",
    props: [
      {
        component: "HeroSplit",
        rijen: [
          { naam: "title", type: "ReactNode", uitleg: "De kop (verplicht)." },
          { naam: "badge / text", type: "string", uitleg: "Label en uitleg." },
          { naam: "primary / secondary", type: "{ label, href }", uitleg: "De knoppen." },
          { naam: "stats", type: "{ value, label }[]", standaard: "[]", uitleg: "Cijfers onder de knoppen." },
          { naam: "visual", type: "ReactNode", uitleg: "Het beeld (verplicht)." },
          { naam: "floating", type: "ReactNode", uitleg: "Zwevend badge op het beeld." },
          KLASSE,
        ],
      },
    ],
  },
  "feature-tabs": {
    uitleg:
      "Een kenmerkensectie: links de kenmerken als knoppen met icoon en uitleg, rechts het beeld bij het gekozen kenmerk. Met autoplay schuift het vanzelf door en loopt er een balkje vol.",
    props: [
      {
        component: "FeatureTabs",
        rijen: [
          { naam: "features", type: "{ title, text, icon?, visual }[]", uitleg: "De kenmerken (verplicht)." },
          { naam: "eyebrow / title", type: "string", uitleg: "Label en kop." },
          { naam: "autoplay", type: "number", standaard: "6000", uitleg: "Doorschuiven in ms; 0 is uit." },
          KLASSE,
        ],
      },
    ],
  },
  "gallery-section": {
    uitleg:
      "Een portfolio in metselwerk: beelden van verschillende hoogtes in kolommen, met bij hover een donkere vervaging en de titel en categorie die omhoog schuiven.",
    props: [
      {
        component: "GallerySection",
        rijen: [
          { naam: "items", type: "{ title, category?, href?, src?, content?, ratio? }[]", uitleg: "Het werk (verplicht)." },
          { naam: "title", type: "string", standaard: "\"Recent werk\"", uitleg: "Kop." },
          { naam: "allHref", type: "string", uitleg: "Link naar alles." },
          KLASSE,
        ],
      },
    ],
  },
  "case-study-section": {
    uitleg:
      "Eén klantverhaal groot gebracht: klant en branche, de uitdaging, wat er is gedaan, drie resultaten in grote cijfers, een quote en het beeld van het werk.",
    props: [
      {
        component: "CaseStudySection",
        rijen: [
          { naam: "client / title / challenge / solution", type: "string", uitleg: "Het verhaal (verplicht)." },
          { naam: "results", type: "{ value, label }[]", uitleg: "Drie resultaten (verplicht)." },
          { naam: "quote", type: "{ text, name, role? }", uitleg: "Een quote." },
          { naam: "visual", type: "ReactNode", uitleg: "Het beeld (verplicht)." },
          { naam: "href / color / industry", type: "string", uitleg: "Link, kleur en branche." },
          KLASSE,
        ],
      },
    ],
  },
  "header-nav": {
    uitleg:
      "Een complete kopbalk: logo, links met een zacht blokje dat meeschuift naar waar je met je muis bent, en een knop. Bij scrollen wordt hij een glazen balk; op telefoons een hamburger met een menu dat openklapt.",
    props: [
      {
        component: "HeaderNav",
        rijen: [
          { naam: "logo", type: "ReactNode", uitleg: "Je logo (verplicht)." },
          { naam: "links", type: "{ label, href }[]", uitleg: "De links (verplicht)." },
          { naam: "cta", type: "{ label, href }", uitleg: "De knop rechts." },
          KLASSE,
        ],
      },
    ],
  },
  "values-section": {
    uitleg:
      "De kernwaarden van een bedrijf: een kop met intro en daaronder genummerde blokken met icoon, titel en uitleg. Bij hover licht het nummer op in de eigen kleur van het blok.",
    props: [
      {
        component: "ValuesSection",
        rijen: [
          { naam: "values", type: "{ title, text, icon?, color? }[]", uitleg: "De waarden (verplicht)." },
          { naam: "eyebrow / title / intro", type: "string", uitleg: "Label, kop en intro." },
          KLASSE,
        ],
      },
    ],
  },
  "scroll-stack": {
    uitleg:
      "Kaarten die bij het scrollen op elkaar stapelen: elke kaart blijft plakken en de volgende schuift eroverheen, terwijl de kaarten eronder iets krimpen en donkerder worden. Werkt in de pagina en in een scrollvak.",
    props: [
      {
        component: "ScrollStack",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "De kaarten (verplicht)." },
          { naam: "top", type: "number", standaard: "24", uitleg: "Plakafstand tot de bovenkant in px." },
          { naam: "offset", type: "number", standaard: "14", uitleg: "Verschuiving per kaart in px." },
          KLASSE,
        ],
      },
    ],
  },
  "marquee-3d": {
    uitleg:
      "Een schuin gekantelde wand van kaarten in kolommen die om en om omhoog en omlaag schuiven, met perspectief. Puur CSS, pauzeert bij hover.",
    props: [
      {
        component: "Marquee3D",
        rijen: [
          { naam: "items", type: "ReactNode[]", uitleg: "De kaarten (verplicht)." },
          { naam: "columns", type: "number", standaard: "4", uitleg: "Aantal kolommen." },
          { naam: "duration", type: "number", standaard: "30", uitleg: "Seconden per rondgang." },
          KLASSE,
        ],
      },
    ],
  },
  "parallax-layers": {
    uitleg:
      "Een scène van lagen die met je muis meebewegen, elk op een eigen diepte: dichtbij veel, ver weg weinig. Twee CSS-variabelen, geen rerenders; op touch blijft het stil.",
    props: [
      {
        component: "ParallaxLayers",
        rijen: [
          { naam: "layers", type: "{ content, depth, className? }[]", uitleg: "De lagen; depth 0 is stil, 1 beweegt het meest (verplicht)." },
          { naam: "strength", type: "number", standaard: "36", uitleg: "Maximale verschuiving in px." },
          { naam: "children", type: "ReactNode", uitleg: "Inhoud bovenop de lagen." },
          KLASSE,
        ],
      },
    ],
  },
  "ken-burns": {
    uitleg:
      "Een diavoorstelling zoals in een documentaire: elk beeld zoomt langzaam en vloeit over in het volgende. Met afbeeldingen (url) of eigen elementen; pauzeert bij hover.",
    props: [
      {
        component: "KenBurns",
        rijen: [
          { naam: "slides", type: "ReactNode[]", uitleg: "De beelden (url's of elementen, verplicht)." },
          { naam: "interval", type: "number", standaard: "6000", uitleg: "Tijd per beeld in ms." },
          { naam: "children", type: "ReactNode", uitleg: "Inhoud bovenop de beelden." },
          KLASSE,
        ],
      },
    ],
  },
  "sticky-reveal": {
    uitleg:
      "Links lees je de stappen onder elkaar, rechts blijft een paneel staan dat steeds het beeld bij de actieve stap toont, met een zachte overgang. Op telefoons staat het beeld bij elke stap.",
    props: [
      {
        component: "StickyReveal",
        rijen: [
          { naam: "steps", type: "{ title, text, visual }[]", uitleg: "De stappen (verplicht)." },
          KLASSE,
        ],
      },
    ],
  },
  "context-menu": {
    uitleg:
      "Een eigen rechtermuisknopmenu voor een vlak: opent bij je cursor en blijft binnen beeld, met iconen, sneltoetsen, scheidingslijnen en rode acties. Op touch na lang drukken; pijltjes, Enter en Escape werken.",
    props: [
      {
        component: "ContextMenu",
        rijen: [
          { naam: "items", type: "({ label, icon?, shortcut?, danger?, onSelect? } | \"separator\")[]", uitleg: "De menu-items (verplicht)." },
          { naam: "children", type: "ReactNode", uitleg: "Het vlak waarin het menu werkt." },
          KLASSE,
        ],
      },
    ],
  },
  "popover": {
    uitleg:
      "Een klein paneel dat bij een klik naast een knop opent, met een pijltje ernaartoe. Sluit met Escape of door ernaast te klikken en zet de focus terug op de knop.",
    props: [
      {
        component: "Popover",
        rijen: [
          { naam: "trigger", type: "ReactNode", uitleg: "Inhoud van de knop (verplicht)." },
          { naam: "children", type: "ReactNode", uitleg: "Inhoud van het paneel." },
          { naam: "side", type: "\"top\" | \"bottom\"", standaard: "\"bottom\"", uitleg: "Boven of onder." },
          { naam: "align", type: "\"start\" | \"center\" | \"end\"", standaard: "\"center\"", uitleg: "Uitlijning." },
          KLASSE,
        ],
      },
    ],
  },
  "notification-center": {
    uitleg:
      "Een belletje met teller dat een lijst meldingen openklapt: ongelezen meldingen hebben een stipje, een klik markeert er één als gelezen en Alles gelezen ruimt de teller op. Het belletje schudt bij ongelezen meldingen.",
    props: [
      {
        component: "NotificationCenter",
        rijen: [
          { naam: "items", type: "{ id, title, text?, time?, read? }[]", uitleg: "De meldingen (verplicht)." },
          { naam: "onRead", type: "(ids: string[]) => void", uitleg: "Als meldingen gelezen zijn." },
          KLASSE,
        ],
      },
    ],
  },
  "tabs-vertical": {
    uitleg:
      "Tabbladen onder elkaar met een balkje dat naar het actieve tabblad glijdt en inhoud die zacht invloeit. Pijltjes omhoog en omlaag werken; op telefoons staan de tabbladen boven de inhoud.",
    props: [
      {
        component: "TabsVertical",
        rijen: [
          { naam: "tabs", type: "{ label, description?, content }[]", uitleg: "De tabbladen (verplicht)." },
          { naam: "defaultIndex", type: "number", standaard: "0", uitleg: "Het tabblad dat eerst openstaat." },
          KLASSE,
        ],
      },
    ],
  },
  "kanban-board": {
    uitleg:
      "Een takenbord met kolommen: sleep kaarten naar een andere kolom of gebruik de pijltjes op een kaart (ook met het toetsenbord). De kolom waar je boven hangt licht op en de tellers lopen mee.",
    props: [
      {
        component: "KanbanBoard",
        rijen: [
          { naam: "columns", type: "{ id, title, cards: { id, title, tag?, color? }[] }[]", uitleg: "De kolommen met kaarten (verplicht)." },
          { naam: "onChange", type: "(columns) => void", uitleg: "Na elke verplaatsing." },
          KLASSE,
        ],
      },
    ],
  },
  "lightbox": {
    uitleg:
      "Een galerij van miniaturen die bij een klik schermvullend opent, met pijlen, teller en onderschrift. Blader met de pijltjestoetsen of door te vegen; Escape of het kruisje sluit en zet de focus terug.",
    props: [
      {
        component: "Lightbox",
        rijen: [
          { naam: "items", type: "{ src?, content?, caption? }[]", uitleg: "De beelden: url of eigen inhoud (verplicht)." },
          KLASSE,
        ],
      },
    ],
  },
  "progress-bar": {
    uitleg:
      "Een voortgangsbalk met label en percentage die zich soepel vult. Zonder waarde loopt er een balkje heen en weer, met striped bewegen er schuine strepen over. Met de juiste ARIA.",
    props: [
      {
        component: "ProgressBar",
        rijen: [
          { naam: "value", type: "number", uitleg: "Van 0 tot 100; leeg is onbepaald." },
          { naam: "label", type: "string", uitleg: "Label boven de balk." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur." },
          { naam: "striped", type: "boolean", standaard: "false", uitleg: "Bewegende strepen." },
          { naam: "size", type: "\"sm\" | \"md\"", standaard: "\"md\"", uitleg: "Dikte." },
          KLASSE,
        ],
      },
    ],
  },
  "empty-state": {
    uitleg:
      "Wat je laat zien als er nog niets is: een icoon in een zwevend, gestippeld rondje met zachte ringen, een vriendelijke kop, uitleg en knoppen naar de volgende stap.",
    props: [
      {
        component: "EmptyState",
        rijen: [
          { naam: "icon", type: "ReactNode", uitleg: "Het icoon (verplicht)." },
          { naam: "title", type: "string", uitleg: "Kop (verplicht)." },
          { naam: "text", type: "string", uitleg: "Uitleg." },
          { naam: "actions", type: "ReactNode", uitleg: "Knoppen." },
          KLASSE,
        ],
      },
    ],
  },
  "shuffle-text": {
    uitleg:
      "De letters liggen eerst door elkaar en schuiven, zodra de kop in beeld komt, één voor één naar hun plek. Schermlezers lezen gewoon de tekst; staat meteen goed bij beweging verminderen.",
    props: [
      {
        component: "ShuffleText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst (verplicht)." },
          { naam: "as", type: "\"h1\" | \"h2\" | \"h3\" | \"p\" | \"span\"", standaard: "\"h2\"", uitleg: "Het element." },
          { naam: "stagger", type: "number", standaard: "45", uitleg: "Tijd tussen twee letters in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "text-path-scroll": {
    uitleg:
      "Tekst die over een golvende lijn glijdt terwijl je scrolt: omlaag schuift hij naar links, omhoog terug. Eén SVG-tekstpad, werkt in de pagina en in een scrollvak.",
    props: [
      {
        component: "TextPathScroll",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst (verplicht); wordt herhaald langs de lijn." },
          { naam: "distance", type: "number", standaard: "0.5", uitleg: "Hoe ver de tekst schuift." },
          KLASSE,
        ],
      },
    ],
  },
  "cut-text": {
    uitleg:
      "Een kop die bij hover doormidden gaat: de bovenste helft schuift naar links, de onderste naar rechts, met een gekleurde snede ertussen. Twee kopieën met clip-path, puur CSS.",
    props: [
      {
        component: "CutText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst (verplicht)." },
          { naam: "color", type: "string", standaard: "\"#f43f5e\"", uitleg: "Kleur van de snede." },
          { naam: "shift", type: "number", standaard: "0.12", uitleg: "Hoe ver de helften schuiven, in em." },
          KLASSE,
        ],
      },
    ],
  },
  "scribble-highlight": {
    uitleg:
      "Een handgetekende streep onder, of cirkel om, een woord, die zichzelf tekent zodra hij in beeld komt. Past zich aan elke woordlengte aan.",
    props: [
      {
        component: "ScribbleHighlight",
        rijen: [
          { naam: "type", type: "\"underline\" | \"circle\"", standaard: "\"underline\"", uitleg: "Streep of cirkel." },
          { naam: "color", type: "string", standaard: "\"#f59e0b\"", uitleg: "Kleur van de lijn." },
          { naam: "delay", type: "number", standaard: "300", uitleg: "Wachttijd voor het tekenen in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "download-button": {
    uitleg:
      "Een downloadknop die tijdens het downloaden een ring met percentage laat vollopen en daarna groen wordt met een vinkje. Geef progress mee voor echte voortgang, of laat hem zelf vollopen.",
    props: [
      {
        component: "DownloadButton",
        rijen: [
          { naam: "label", type: "string", standaard: "\"Download PDF\"", uitleg: "Tekst op de knop." },
          { naam: "progress", type: "number", uitleg: "Echte voortgang van 0 tot 100." },
          { naam: "onDownload", type: "() => void", uitleg: "Bij de klik." },
          KLASSE,
        ],
      },
    ],
  },
  "neon-button": {
    uitleg:
      "Een knop als een neonbord: dunne gloeiende rand en tekst die bij hover oplicht en kort flikkert alsof de buis aanspringt. Voor donkere vlakken; puur CSS.",
    props: [
      {
        component: "NeonButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#22d3ee\"", uitleg: "Kleur van het neon." },
          { naam: "...props", type: "ButtonHTMLAttributes", uitleg: "Alle attributen van een knop." },
          KLASSE,
        ],
      },
    ],
  },
  "spotlight-button": {
    uitleg:
      "Een donkere knop waarin een zacht licht je cursor volgt en de rand oplicht waar je bent. Twee CSS-variabelen die meeschuiven, zonder rerenders.",
    props: [
      {
        component: "SpotlightButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#a5b4fc\"", uitleg: "Kleur van het licht." },
          { naam: "...props", type: "ButtonHTMLAttributes", uitleg: "Alle attributen van een knop." },
          KLASSE,
        ],
      },
    ],
  },
  "glass-button": {
    uitleg:
      "Een knop van mat glas voor op foto's, video en kleurrijke vlakken: zachte vervaging, een lichte bovenrand en een glans die bij hover voorbij trekt. Puur CSS.",
    props: [
      {
        component: "GlassButton",
        rijen: [
          { naam: "...props", type: "ButtonHTMLAttributes", uitleg: "Alle attributen van een knop." },
          KLASSE,
        ],
      },
    ],
  },
  "cart-button": {
    uitleg:
      "In winkelmand dat na een klik verandert in een aantalkiezer met een groen vinkje; bij nul klapt hij terug naar de knop. Geef onChange mee om je winkelmand bij te werken.",
    props: [
      {
        component: "CartButton",
        rijen: [
          { naam: "quantity / defaultQuantity", type: "number", standaard: "0", uitleg: "Het aantal, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(quantity: number) => void", uitleg: "Na elke wijziging." },
          { naam: "max", type: "number", standaard: "9", uitleg: "Hoogste aantal." },
          { naam: "label", type: "string", standaard: "\"In winkelmand\"", uitleg: "Tekst op de knop." },
          KLASSE,
        ],
      },
    ],
  },
  "menu-toggle": {
    uitleg:
      "Een hamburgerknop waarvan de drie streepjes in een kruisje veranderen: de middelste verdwijnt, de andere draaien. Met aria-expanded voor schermlezers.",
    props: [
      {
        component: "MenuToggle",
        rijen: [
          { naam: "open / defaultOpen", type: "boolean", standaard: "false", uitleg: "Open of dicht." },
          { naam: "onChange", type: "(open: boolean) => void", uitleg: "Na elke klik." },
          KLASSE,
        ],
      },
    ],
  },
  "ripple-dots": {
    uitleg:
      "Een stippenraster waar golven als rimpelingen in water doorheen trekken, vanuit het midden of vanaf waar je klikt. Eén canvas, stopt buiten beeld en staat stil bij beweging verminderen.",
    props: [
      {
        component: "RippleDots",
        rijen: [
          { naam: "spacing", type: "number", standaard: "20", uitleg: "Afstand tussen stippen in px." },
          { naam: "color", type: "string", standaard: "\"#818cf8\"", uitleg: "Kleur (hex)." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Snelheid van de golven." },
          KLASSE,
        ],
      },
    ],
  },
  "lamp": {
    uitleg:
      "Een lamp boven je kop: een gloeiende lijn met een lichtbundel die zich bij het laden openvouwt en naar beneden uitwaaiert over de tekst. Twee conische verlopen en een gloed, puur CSS.",
    props: [
      {
        component: "Lamp",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#22d3ee\"", uitleg: "Kleur van het licht." },
          { naam: "children", type: "ReactNode", uitleg: "Je kop of inhoud onder de lamp." },
          KLASSE,
        ],
      },
    ],
  },
  "bokeh": {
    uitleg:
      "Zachte, onscherpe lichtvlekken in een paar kleuren die traag rondzweven, zoals bij een foto met open diafragma. Radiale verlopen in plaats van blur-filters, dus licht voor elk toestel.",
    props: [
      {
        component: "Bokeh",
        rijen: [
          { naam: "colors", type: "string[]", uitleg: "De kleuren van de vlekken." },
          { naam: "count", type: "number", standaard: "16", uitleg: "Aantal vlekken." },
          KLASSE,
        ],
      },
    ],
  },
  "topography": {
    uitleg:
      "Hoogtelijnen zoals op een wandelkaart: rond een paar toppen golven de lijnen in onregelmatige ringen, en het geheel schuift heel traag. Op de server berekend, puur SVG en CSS.",
    props: [
      {
        component: "Topography",
        rijen: [
          { naam: "seed", type: "number", standaard: "7", uitleg: "Kies een ander getal voor een andere vorm." },
          { naam: "rings", type: "number", standaard: "9", uitleg: "Aantal ringen per top." },
          KLASSE,
        ],
      },
    ],
  },
  "moving-stripes": {
    uitleg:
      "Schuine strepen die rustig voorbij schuiven, vervaagd naar de randen. Een herhalend verloop dat precies één tegel opschuift, dus naadloos en scherp op elk scherm.",
    props: [
      {
        component: "MovingStripes",
        rijen: [
          { naam: "color", type: "string", standaard: "\"rgba(99,102,241,0.18)\"", uitleg: "Kleur van de strepen." },
          { naam: "gap", type: "number", standaard: "14", uitleg: "Afstand tussen strepen in px." },
          { naam: "duration", type: "number", standaard: "1.2", uitleg: "Seconden per verschuiving." },
          KLASSE,
        ],
      },
    ],
  },
  "circuit-lines": {
    uitleg:
      "Een printplaat als achtergrond: banen met rechte hoeken, knooppunten aan de uiteinden en lichtpulsen die over de banen reizen. Vaste vorm per zaad, op de server berekend; puur SVG en CSS.",
    props: [
      {
        component: "CircuitLines",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#22d3ee\"", uitleg: "Kleur van de pulsen." },
          { naam: "traces", type: "number", standaard: "18", uitleg: "Aantal banen." },
          { naam: "seed", type: "number", standaard: "3", uitleg: "Andere vorm." },
          KLASSE,
        ],
      },
    ],
  },
  "pricing-card": {
    uitleg:
      "Eén prijskaart: naam, uitleg, een grote prijs met periode, een lijst met vinkjes en een knop. Met featured wordt hij donker met een gloeiende rand en het label Populair.",
    props: [
      {
        component: "PricingCard",
        rijen: [
          { naam: "name / price", type: "string", uitleg: "Naam en prijs (verplicht)." },
          { naam: "period", type: "string", standaard: "\"per maand\"", uitleg: "Periode na de prijs." },
          { naam: "description", type: "string", uitleg: "Korte uitleg." },
          { naam: "features", type: "string[]", uitleg: "De vinkjes (verplicht)." },
          { naam: "cta / href", type: "string", standaard: "\"Kies dit pakket\"", uitleg: "Knop en link." },
          { naam: "featured", type: "boolean", standaard: "false", uitleg: "Uitgelicht en donker." },
          KLASSE,
        ],
      },
    ],
  },
  "notification-card": {
    uitleg:
      "Een melding zoals op je telefoon: glazen kaart met app-icoon, naam, tijd, titel en tekst die van boven inschuift. Stapel er een paar met een vertraging voor een levendige hero.",
    props: [
      {
        component: "NotificationCard",
        rijen: [
          { naam: "app / title / text", type: "string", uitleg: "App, titel en tekst (verplicht)." },
          { naam: "icon", type: "ReactNode", uitleg: "Het app-icoon (verplicht)." },
          { naam: "color", type: "string", standaard: "\"#22c55e\"", uitleg: "Kleur van het icoon." },
          { naam: "time", type: "string", standaard: "\"nu\"", uitleg: "Tijd rechtsboven." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Vertraging van het inschuiven in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "quote-card": {
    uitleg:
      "Eén sterke uitspraak, groot gezet: een gekleurd aanhalingsteken, de quote als rustige kop en daaronder wie het zei. Voor tussen twee secties of naast een case.",
    props: [
      {
        component: "QuoteCard",
        rijen: [
          { naam: "quote / name", type: "string", uitleg: "De uitspraak en de naam (verplicht)." },
          { naam: "role", type: "string", uitleg: "Functie of bedrijf." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van het teken en de gloed." },
          KLASSE,
        ],
      },
    ],
  },
  "event-card": {
    uitleg:
      "Een evenementkaart met een gekleurd datumblok, titel, tijd, plaats, het aantal aanmeldingen en een knop. Voor agenda's, webinars en workshops.",
    props: [
      {
        component: "EventCard",
        rijen: [
          { naam: "day / month / title", type: "string", uitleg: "Datum en titel (verplicht)." },
          { naam: "time / location / tag", type: "string", uitleg: "Tijd, plaats en label." },
          { naam: "attendees", type: "number", uitleg: "Aantal aanmeldingen." },
          { naam: "cta / href", type: "string", standaard: "\"Aanmelden\"", uitleg: "Knop en link." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van het datumblok." },
          KLASSE,
        ],
      },
    ],
  },
  "bar-chart-card": {
    uitleg:
      "Een KPI-kaart met een staafdiagram dat bij het laden omhoog groeit, staaf na staaf. De hoogste staaf licht op met het getal erboven; schermlezers krijgen een tabel.",
    props: [
      {
        component: "BarChartCard",
        rijen: [
          { naam: "title / value", type: "string", uitleg: "Titel en hoofdgetal (verplicht)." },
          { naam: "delta", type: "number", uitleg: "Verschil in procent." },
          { naam: "data", type: "{ label, value }[]", uitleg: "De staven (verplicht)." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur." },
          KLASSE,
        ],
      },
    ],
  },
  "job-card": {
    uitleg:
      "Een vacaturekaart: bedrijf en functie, plaats, uren en salaris als labels, een korte omschrijving en een knop die bij hover een pijltje laat zien.",
    props: [
      {
        component: "JobCard",
        rijen: [
          { naam: "company / title", type: "string", uitleg: "Bedrijf en functie (verplicht)." },
          { naam: "location / hours / salary", type: "string", uitleg: "De labels." },
          { naam: "description / posted", type: "string", uitleg: "Omschrijving en plaatsingsdatum." },
          { naam: "href", type: "string", standaard: "\"#\"", uitleg: "Link naar de vacature." },
          { naam: "color", type: "string", standaard: "\"#0ea5e9\"", uitleg: "Kleur van het logo-vak." },
          KLASSE,
        ],
      },
    ],
  },
  "review-card": {
    uitleg:
      "Een review zoals op een reviewplatform: sterren in vakjes, een kop, de tekst, naam en datum. Geen foto's of handles; zakelijk en rustig.",
    props: [
      {
        component: "ReviewCard",
        rijen: [
          { naam: "rating", type: "number", standaard: "5", uitleg: "Aantal sterren." },
          { naam: "title / text / name", type: "string", uitleg: "Kop, tekst en naam (verplicht)." },
          { naam: "date", type: "string", uitleg: "Datum." },
          { naam: "color", type: "string", standaard: "\"#00b67a\"", uitleg: "Kleur van de vakjes." },
          KLASSE,
        ],
      },
    ],
  },
  "faq-section": {
    uitleg:
      "Een complete FAQ-sectie: links de kop, uitleg en een knop naar contact, rechts de vragen die openklappen met een plusje dat een kruisje wordt. Gebouwd op details en summary, dus zonder JavaScript en goed voor SEO.",
    props: [
      {
        component: "FaqSection",
        rijen: [
          { naam: "items", type: "{ question, answer }[]", uitleg: "De vragen (verplicht); de eerste staat open." },
          { naam: "title", type: "string", standaard: "\"Veelgestelde vragen\"", uitleg: "Kop." },
          { naam: "intro", type: "string", uitleg: "Uitleg onder de kop." },
          { naam: "action", type: "ReactNode", uitleg: "Knop of link onder de intro." },
          KLASSE,
        ],
      },
    ],
  },
  "team-section": {
    uitleg:
      "Een teamblok: kop en intro, daaronder de mensen in een raster. Bij hover of focus schuift er een balk met links omhoog over de foto; zonder foto worden het initialen op een eigen kleurverloop.",
    props: [
      {
        component: "TeamSection",
        rijen: [
          { naam: "members", type: "{ name, role, image?, color?, links? }[]", uitleg: "De teamleden (verplicht)." },
          { naam: "eyebrow / title / intro", type: "string", uitleg: "Label, kop en intro." },
          KLASSE,
        ],
      },
    ],
  },
  "blog-section": {
    uitleg:
      "Een blogblok voor de homepage: kop met een link naar alle artikelen, één uitgelicht artikel groot en drie kleinere ernaast. Beelden zoomen in bij hover; zonder beeld een verloop.",
    props: [
      {
        component: "BlogSection",
        rijen: [
          { naam: "posts", type: "{ title, href, excerpt?, category?, date?, image?, gradient? }[]", uitleg: "De artikelen; het eerste wordt uitgelicht (verplicht)." },
          { naam: "title", type: "string", standaard: "\"Laatste inzichten\"", uitleg: "Kop." },
          { naam: "allHref", type: "string", uitleg: "Link naar alle artikelen." },
          KLASSE,
        ],
      },
    ],
  },
  "comparison-table": {
    uitleg:
      "Een vergelijkingstabel voor pakketten: kolommen per plan met prijs en knop, rijen per kenmerk in groepen, met vinkjes, streepjes of tekst. Eén plan licht op als aanbevolen; scrolt zijwaarts op kleine schermen.",
    props: [
      {
        component: "ComparisonTable",
        rijen: [
          { naam: "plans", type: "{ name, price, period?, href?, highlighted? }[]", uitleg: "De pakketten (verplicht)." },
          { naam: "features", type: "{ group, rows: { feature, values }[] }[]", uitleg: "Kenmerken per groep; values per plan: true, false of tekst (verplicht)." },
          { naam: "cta", type: "string", standaard: "\"Kies\"", uitleg: "Tekst op de knoppen." },
          KLASSE,
        ],
      },
    ],
  },
  "contact-section": {
    uitleg:
      "Een complete contactsectie: links de kop en manieren om contact op te nemen, rechts een formulier dat bij verlaten van een veld controleert en na versturen een persoonlijk bedankje toont. Geef onSubmit mee om het bericht echt te versturen.",
    props: [
      {
        component: "ContactSection",
        rijen: [
          { naam: "title / intro", type: "string", uitleg: "Kop en uitleg." },
          { naam: "methods", type: "{ label, value, href?, icon }[]", standaard: "[]", uitleg: "Contactmanieren links." },
          { naam: "subjects", type: "string[]", uitleg: "Keuzes voor het onderwerp." },
          { naam: "onSubmit", type: "(data: { name, email, subject, message }) => void | Promise<void>", uitleg: "Versturen; bij een fout toont het formulier een melding." },
          KLASSE,
        ],
      },
    ],
  },
  "not-found-section": {
    uitleg:
      "Een 404-pagina die niet als een doodlopende weg voelt: een groot omlijnd 404 met een zwevende gloed, uitleg, een zoekveld en snelle links. Het zoekveld is een gewoon formulier, dus het werkt zonder JavaScript.",
    props: [
      {
        component: "NotFoundSection",
        rijen: [
          { naam: "title / text", type: "string", uitleg: "Kop en uitleg." },
          { naam: "searchAction", type: "string", standaard: "\"/zoeken\"", uitleg: "Waar het zoekformulier naartoe gaat (GET met ?q=)." },
          { naam: "links", type: "{ label, href }[]", standaard: "[]", uitleg: "Snelle links onderaan." },
          KLASSE,
        ],
      },
    ],
  },
  "waitlist-section": {
    uitleg:
      "Een wachtlijstblok voor een lancering: label met pulserend stipje, grote kop, een e-mailveld met knop op één regel, avatars met het aantal aanmeldingen en een bedankje dat inschuift. Geef onJoin mee om het adres op te slaan.",
    props: [
      {
        component: "WaitlistSection",
        rijen: [
          { naam: "badge / title / text", type: "string", uitleg: "Label, kop en uitleg." },
          { naam: "count", type: "number", standaard: "1240", uitleg: "Aantal mensen op de lijst." },
          { naam: "onJoin", type: "(email: string) => void | Promise<void>", uitleg: "Opslaan van het adres." },
          KLASSE,
        ],
      },
    ],
  },
  "integrations-section": {
    uitleg:
      "Een blok over koppelingen: links de uitleg, rechts een raster van acht tegels rond je eigen logo. Lichtpulsen lopen over de lijnen naar het hart en de tegels lichten op bij hover. Puur CSS.",
    props: [
      {
        component: "IntegrationsSection",
        rijen: [
          { naam: "integrations", type: "{ name, icon, color? }[]", uitleg: "Acht koppelingen (verplicht)." },
          { naam: "center", type: "ReactNode", uitleg: "Je logo in het midden." },
          { naam: "eyebrow / title / text", type: "string", uitleg: "Label, kop en uitleg." },
          { naam: "action", type: "ReactNode", uitleg: "Knop onder de uitleg." },
          KLASSE,
        ],
      },
    ],
  },
  "process-section": {
    uitleg:
      "Een werkwijze in stappen: genummerde kaarten naast elkaar met een lijn die zich vult, en per stap een icoon, titel, uitleg en doorlooptijd. Op telefoons staan de stappen onder elkaar.",
    props: [
      {
        component: "ProcessSection",
        rijen: [
          { naam: "steps", type: "{ title, text, icon?, duration? }[]", uitleg: "De stappen (verplicht)." },
          { naam: "eyebrow / title", type: "string", uitleg: "Label en kop." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de lijn en nummers." },
          KLASSE,
        ],
      },
    ],
  },
  "announcement-bar": {
    uitleg:
      "Een smalle balk boven je site met een label, een korte zin met pijl en een glans die er af en toe overheen trekt. Weg te klikken met een soepele overgang; met storageKey blijft hij weg, ook na herladen.",
    props: [
      {
        component: "AnnouncementBar",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "De tekst." },
          { naam: "label", type: "string", standaard: "\"Nieuw\"", uitleg: "Label links." },
          { naam: "href", type: "string", uitleg: "Maak de tekst een link." },
          { naam: "storageKey", type: "string", uitleg: "Onthoud het wegklikken in localStorage." },
          { naam: "dismissible", type: "boolean", standaard: "true", uitleg: "Toon het kruisje." },
          KLASSE,
        ],
      },
    ],
  },
  "testimonials-section": {
    uitleg:
      "Ervaringen in een rustig metselwerk van kaarten: één uitgelichte quote groot en donker, de rest licht eromheen, met sterren, naam, functie en bedrijf. De kolommen verdelen zich vanzelf.",
    props: [
      {
        component: "TestimonialsSection",
        rijen: [
          { naam: "items", type: "{ quote, name, role?, company?, rating?, featured? }[]", uitleg: "De ervaringen (verplicht)." },
          { naam: "eyebrow / title", type: "string", uitleg: "Label en kop." },
          KLASSE,
        ],
      },
    ],
  },
  "changelog-section": {
    uitleg:
      "Een changelog zoals bij goede software: per versie de datum links (op grote schermen blijft die staan), rechts een titel, gekleurde labels (nieuw, verbeterd, opgelost) en de wijzigingen op een tijdlijn.",
    props: [
      {
        component: "ChangelogSection",
        rijen: [
          { naam: "releases", type: "{ version, date, title, summary?, changes: { type: \"new\" | \"improved\" | \"fixed\", text }[] }[]", uitleg: "De versies (verplicht)." },
          { naam: "title", type: "string", standaard: "\"Wat is er nieuw\"", uitleg: "Kop." },
          KLASSE,
        ],
      },
    ],
  },
  "expandable-card": {
    uitleg:
      "Een compacte rij die bij een klik uitgroeit tot een grote kaart in het midden van het scherm, en bij sluiten terugkrimpt naar zijn plek. De overgang meet waar de rij staat (FLIP), dus het voelt als één element. Sluit met Escape, het kruisje of ernaast klikken.",
    props: [
      {
        component: "ExpandableCard",
        rijen: [
          { naam: "title", type: "string", uitleg: "Titel (verplicht)." },
          { naam: "subtitle", type: "string", uitleg: "Regel onder de titel." },
          { naam: "media", type: "ReactNode", uitleg: "Beeld of verloop, klein in de rij en groot in de kaart (verplicht)." },
          { naam: "cta", type: "string", standaard: "\"Bekijk\"", uitleg: "Tekst op de knop in de rij." },
          { naam: "children", type: "ReactNode", uitleg: "De inhoud van de grote kaart." },
          KLASSE,
        ],
      },
    ],
  },
  "profile-card": {
    uitleg:
      "Een profielkaart met een gekleurde banner, een avatar die eroverheen valt, statistieken, vaardigheden en twee knoppen. Zonder foto worden het initialen op een verloop in je eigen kleur.",
    props: [
      {
        component: "ProfileCard",
        rijen: [
          { naam: "name / role", type: "string", uitleg: "Naam en functie (verplicht)." },
          { naam: "location", type: "string", uitleg: "Plaats rechtsboven." },
          { naam: "image", type: "string", uitleg: "Foto (url); zonder foto initialen." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van banner en avatar." },
          { naam: "stats", type: "{ label, value }[]", standaard: "[]", uitleg: "Drie statistieken." },
          { naam: "skills", type: "string[]", standaard: "[]", uitleg: "Vaardigheden als labels." },
          { naam: "actions", type: "ReactNode", uitleg: "Twee knoppen onderaan." },
          KLASSE,
        ],
      },
    ],
  },
  "article-card": {
    uitleg:
      "Een blogkaart waarvan het beeld bij hover langzaam inzoomt, met categorie, datum, leestijd, een titel waaronder een lijn groeit en de auteur. De hele kaart is één link; zonder beeld een verloop.",
    props: [
      {
        component: "ArticleCard",
        rijen: [
          { naam: "title", type: "string", uitleg: "Titel (verplicht)." },
          { naam: "excerpt", type: "string", uitleg: "Korte samenvatting (twee regels)." },
          { naam: "category / date / readingTime / author", type: "string", uitleg: "Gegevens rond de titel." },
          { naam: "image", type: "string", uitleg: "Beeld (url)." },
          { naam: "gradient", type: "string", uitleg: "Verloop zonder beeld." },
          { naam: "...props", type: "AnchorHTMLAttributes", uitleg: "href en andere link-attributen." },
          KLASSE,
        ],
      },
    ],
  },
  "music-card": {
    uitleg:
      "Een kleine muziekspeler: hoes met een equalizer die danst tijdens het afspelen, een aanklikbare voortgangsbalk en knoppen voor vorige, afspelen en volgende. Alleen de weergave; koppel je eigen audio via onPlayChange.",
    props: [
      {
        component: "MusicCard",
        rijen: [
          { naam: "tracks", type: "{ title, artist, duration, cover? }[]", uitleg: "De nummers; duur in seconden (verplicht)." },
          { naam: "onPlayChange", type: "(playing: boolean, index: number) => void", uitleg: "Bij afspelen en pauzeren." },
          KLASSE,
        ],
      },
    ],
  },
  "weather-card": {
    uitleg:
      "Een weerkaart met een levend icoon: de zon draait langzaam, wolken drijven en regen valt. Met temperatuur, plaats, omschrijving, hoogste en laagste temperatuur en de komende uren. Puur CSS.",
    props: [
      {
        component: "WeatherCard",
        rijen: [
          { naam: "city / temperature", type: "string / number", uitleg: "Plaats en temperatuur (verplicht)." },
          { naam: "condition", type: "\"sunny\" | \"cloudy\" | \"rainy\"", uitleg: "Het weer; bepaalt icoon en achtergrond (verplicht)." },
          { naam: "description", type: "string", uitleg: "Omschrijving." },
          { naam: "high / low", type: "number", uitleg: "Hoogste en laagste temperatuur." },
          { naam: "hourly", type: "{ time, temperature, condition }[]", standaard: "[]", uitleg: "De komende uren (maximaal vijf)." },
          KLASSE,
        ],
      },
    ],
  },
  "browser-frame": {
    uitleg:
      "Een browserrand om een screenshot of live voorbeeld: stoplichtjes, terug- en vooruitknoppen en een adresbalk met slotje. Je eigen inhoud komt eronder; licht en donker, puur CSS.",
    props: [
      {
        component: "BrowserFrame",
        rijen: [
          { naam: "url", type: "string", standaard: "\"reactly.nl\"", uitleg: "Adres in de balk." },
          { naam: "children", type: "ReactNode", uitleg: "De inhoud van het venster." },
          KLASSE,
        ],
      },
    ],
  },
  "phone-frame": {
    uitleg:
      "Een telefoon met dunne rand, zijknoppen, cameraeiland en statusbalk met tijd en batterij. De inhoud scrolt binnen het scherm; de maat schaalt met de breedte. Puur CSS.",
    props: [
      {
        component: "PhoneFrame",
        rijen: [
          { naam: "time", type: "string", standaard: "\"10:24\"", uitleg: "Tijd in de statusbalk." },
          { naam: "statusBar", type: "\"light\" | \"dark\"", standaard: "\"dark\"", uitleg: "Lichte of donkere statusbalk." },
          { naam: "children", type: "ReactNode", uitleg: "Het scherm." },
          KLASSE,
        ],
      },
    ],
  },
  "ticket-card": {
    uitleg:
      "Een toegangskaartje: links de gegevens, rechts een afscheurstrook met stoel en barcode, gescheiden door een geperforeerde lijn met halve rondjes. De barcode wordt uit de code berekend. Puur CSS.",
    props: [
      {
        component: "TicketCard",
        rijen: [
          { naam: "event / date / code", type: "string", uitleg: "Naam, datum en code (verplicht)." },
          { naam: "time / venue / seat", type: "string", uitleg: "Tijd, locatie en stoel." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Accentkleur." },
          KLASSE,
        ],
      },
    ],
  },
  "project-card": {
    uitleg:
      "Een projectkaart voor een dashboard: status, een voortgangsbalk die zich vult, taken, deadline en het team als overlappende avatars. Kleurt mee met een tint per project.",
    props: [
      {
        component: "ProjectCard",
        rijen: [
          { naam: "title / progress", type: "string / number", uitleg: "Naam en voortgang 0-100 (verplicht)." },
          { naam: "client / status / due", type: "string", uitleg: "Klant, status en deadline." },
          { naam: "tasks", type: "[number, number]", uitleg: "Afgeronde en totale taken." },
          { naam: "team", type: "string[]", standaard: "[]", uitleg: "Namen; wordt initialen." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Tint van het project." },
          KLASSE,
        ],
      },
    ],
  },
  "flickering-grid": {
    uitleg:
      "Een raster van kleine vakjes die willekeurig oplichten en uitdoven, als een levend schermpje achter je content. Eén canvas, scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen.",
    props: [
      {
        component: "FlickeringGrid",
        rijen: [
          { naam: "squareSize", type: "number", standaard: "4", uitleg: "Grootte van een vakje in px." },
          { naam: "gap", type: "number", standaard: "6", uitleg: "Ruimte tussen vakjes in px." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur (hex)." },
          { naam: "maxOpacity", type: "number", standaard: "0.35", uitleg: "Hoogste helderheid." },
          { naam: "flickerChance", type: "number", standaard: "0.3", uitleg: "Kans per seconde dat een vakje wisselt." },
          KLASSE,
        ],
      },
    ],
  },
  "shooting-stars": {
    uitleg:
      "Een nachthemel met zacht twinkelende sterren en af en toe een vallende ster met een gloeiende staart. Eén canvas met een donkere achtergrond, stopt buiten beeld en toont alleen de sterren bij beweging verminderen.",
    props: [
      {
        component: "ShootingStars",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#ffffff\"", uitleg: "Kleur van de kop (hex)." },
          { naam: "trailColor", type: "string", standaard: "\"#818cf8\"", uitleg: "Kleur van de staart (hex)." },
          { naam: "frequency", type: "number", standaard: "1800", uitleg: "Gemiddelde tijd tussen vallende sterren in ms." },
          { naam: "density", type: "number", standaard: "1.4", uitleg: "Vaste sterren per 10.000 px²." },
          KLASSE,
        ],
      },
    ],
  },
  "matrix-rain": {
    uitleg:
      "Kolommen vallende tekens met een felle kop en een vervagend spoor, de klassieke digitale regen. Eén canvas met een eigen achtergrondkleur en instelbare snelheid; stopt buiten beeld.",
    props: [
      {
        component: "MatrixRain",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#22c55e\"", uitleg: "Kleur van de tekens." },
          { naam: "background", type: "string", standaard: "\"#030806\"", uitleg: "Achtergrond (hex met 6 tekens)." },
          { naam: "fontSize", type: "number", standaard: "15", uitleg: "Lettergrootte in px." },
          { naam: "fps", type: "number", standaard: "22", uitleg: "Beelden per seconde." },
          KLASSE,
        ],
      },
    ],
  },
  "interactive-dots": {
    uitleg:
      "Een rustig stippenraster dat tot leven komt rond je cursor: stippen groeien, kleuren mee en wijken opzij, en veren daarna terug. Eén canvas dat alleen tekent als er iets beweegt.",
    props: [
      {
        component: "InteractiveDots",
        rijen: [
          { naam: "spacing", type: "number", standaard: "22", uitleg: "Afstand tussen stippen in px." },
          { naam: "color", type: "string", standaard: "\"#a3a3a3\"", uitleg: "Kleur in rust (hex)." },
          { naam: "activeColor", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur rond de cursor (hex)." },
          { naam: "radius", type: "number", standaard: "140", uitleg: "Bereik van de cursor in px." },
          KLASSE,
        ],
      },
    ],
  },
  "hexagon-pattern": {
    uitleg:
      "Een honingraat van dunne lijnen met hier en daar een cel die zacht oplicht, en een lichtbaan die er langzaam overheen trekt. Eén SVG-patroon, puur CSS, ook als servercomponent.",
    props: [
      {
        component: "HexagonPattern",
        rijen: [
          { naam: "size", type: "number", standaard: "18", uitleg: "Lengte van een zijde in px." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de cellen en de lichtbaan (hex)." },
          KLASSE,
        ],
      },
    ],
  },
  "pixel-trail": {
    uitleg:
      "Een onzichtbaar raster waarin de vakjes onder je cursor oplichten en langzaam uitdoven, zodat je een spoor van pixels trekt. Snelle bewegingen worden doorgetrokken; het canvas tekent alleen als het nodig is.",
    props: [
      {
        component: "PixelTrail",
        rijen: [
          { naam: "pixelSize", type: "number", standaard: "22", uitleg: "Grootte van een vakje in px." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de vakjes." },
          { naam: "fade", type: "number", standaard: "900", uitleg: "Tijd tot uitgedoofd in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "wave-lines": {
    uitleg:
      "Tientallen horizontale lijnen die als een zijden doek golven, met een bobbel die je cursor volgt. Doet denken aan hoogtelijnen of geluid. Eén canvas, stopt buiten beeld.",
    props: [
      {
        component: "WaveLines",
        rijen: [
          { naam: "lines", type: "number", standaard: "34", uitleg: "Aantal lijnen." },
          { naam: "color", type: "string", standaard: "\"#818cf8\"", uitleg: "Kleur (hex)." },
          { naam: "amplitude", type: "number", standaard: "18", uitleg: "Hoogte van de golven in px." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Snelheid." },
          KLASSE,
        ],
      },
    ],
  },
  "snowfall": {
    uitleg:
      "Zachte sneeuw die naar beneden dwarrelt, met vlokken in verschillende maten en snelheden en een beetje wind. Mooi voor een winteractie of feestelijke header. Eén canvas, stopt buiten beeld.",
    props: [
      {
        component: "Snowfall",
        rijen: [
          { naam: "density", type: "number", standaard: "1.1", uitleg: "Vlokken per 10.000 px²." },
          { naam: "color", type: "string", standaard: "\"#ffffff\"", uitleg: "Kleur (hex)." },
          { naam: "wind", type: "number", standaard: "0.3", uitleg: "Wind naar rechts (positief) of links." },
          KLASSE,
        ],
      },
    ],
  },
  "grain-overlay": {
    uitleg:
      "Een laagje filmkorrel over een verloop of foto, voor een warme, analoge look. Een piepklein SVG-ruisplaatje dat licht verspringt. Zet het in een vak met relative en overflow-hidden; puur CSS.",
    props: [
      {
        component: "GrainOverlay",
        rijen: [
          { naam: "opacity", type: "number", standaard: "0.22", uitleg: "Sterkte van de korrel." },
          { naam: "animated", type: "boolean", standaard: "true", uitleg: "Laat de korrel verspringen." },
          KLASSE,
        ],
      },
    ],
  },
  "radar": {
    uitleg:
      "Een radarscherm met ringen, een draaiende scanbaan en stipjes die precies oplichten als de baan ze raakt. Mooi voor een websitescan of gevonden kansen. Puur CSS, ook als servercomponent.",
    props: [
      {
        component: "Radar",
        rijen: [
          { naam: "size", type: "number", standaard: "280", uitleg: "Doorsnede in px." },
          { naam: "duration", type: "number", standaard: "4", uitleg: "Seconden per rondje." },
          { naam: "color", type: "string", standaard: "\"#10b981\"", uitleg: "Kleur (hex)." },
          { naam: "blips", type: "{ angle, distance }[]", uitleg: "Stipjes: hoek in graden (0 is boven) en afstand van 0 tot 1." },
          KLASSE,
        ],
      },
    ],
  },
  "animated-beam": {
    uitleg:
      "Een lichtstraal die over een gebogen lijn tussen twee elementen reist, ideaal voor koppelingen en datastromen. Geef de container en de twee elementen als ref mee; de lijn meet zichzelf opnieuw bij elke maatverandering. BeamNode is een kant-en-klaar rondje voor een icoon.",
    props: [
      {
        component: "AnimatedBeam",
        rijen: [
          { naam: "containerRef / fromRef / toRef", type: "RefObject<HTMLElement>", uitleg: "De container en de twee eindpunten (verplicht)." },
          { naam: "curvature", type: "number", standaard: "0", uitleg: "Hoe ver de lijn buigt in px." },
          { naam: "reverse", type: "boolean", standaard: "false", uitleg: "De straal reist de andere kant op." },
          { naam: "duration", type: "number", standaard: "3.2", uitleg: "Seconden per reis." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Wachttijd in seconden." },
          { naam: "gradientStart / gradientStop", type: "string", standaard: "\"#f59e0b\" / \"#8b5cf6\"", uitleg: "Kleuren van de straal." },
          KLASSE,
        ],
      },
      {
        component: "BeamNode",
        rijen: [
          { naam: "...props", type: "HTMLAttributes<HTMLDivElement>", uitleg: "Een rond vak voor een icoon, met ref." },
          KLASSE,
        ],
      },
    ],
  },
  "image-trail": {
    uitleg:
      "Beweeg je muis door het vlak en er verschijnt een spoor van beelden die opploppen, licht gedraaid, en weer wegzakken. Werkt met afbeeldingen (url) of je eigen elementen; je eigen inhoud blijft erboven.",
    props: [
      {
        component: "ImageTrail",
        rijen: [
          { naam: "items", type: "ReactNode[]", uitleg: "Afbeeldingen (url) of eigen elementen (verplicht)." },
          { naam: "threshold", type: "number", standaard: "70", uitleg: "Afstand in px tussen twee beelden." },
          { naam: "life", type: "number", standaard: "1000", uitleg: "Levensduur van één beeld in ms." },
          { naam: "children", type: "ReactNode", uitleg: "Je eigen inhoud, boven het spoor." },
          KLASSE,
        ],
      },
    ],
  },
  "custom-cursor": {
    uitleg:
      "Vervangt binnen een vlak de muis door een stip en een ring die zacht naijlt. Boven links en knoppen groeit de ring, en met data-cursor op een element staat er tekst in. Op touchschermen blijft alles gewoon.",
    props: [
      {
        component: "CustomCursor",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#ffffff\"", uitleg: "Kleur van stip en ring (mix-blend difference)." },
          { naam: "children", type: "ReactNode", uitleg: "De inhoud; zet data-cursor=\"Bekijk\" op elementen voor tekst in de ring." },
          KLASSE,
        ],
      },
    ],
  },
  "horizontal-scroll": {
    uitleg:
      "Een sectie die blijft staan terwijl je omlaag scrolt en de inhoud zijwaarts laat schuiven. De hoogte rekent zichzelf uit aan de hand van de inhoud. Werkt in de pagina en in een scrollvak; bij beweging verminderen wordt het een gewone rij om door te vegen.",
    props: [
      {
        component: "HorizontalScroll",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "De kaarten of panelen naast elkaar (verplicht)." },
          KLASSE,
        ],
      },
    ],
  },
  "scroll-zoom": {
    uitleg:
      "Een beeld dat tijdens het scrollen groeit van een afgeronde kaart tot het hele vlak, terwijl de hoeken rechttrekken. Voor een video, product of sfeerbeeld. Werkt in de pagina en in een scrollvak, en staat stil bij beweging verminderen.",
    props: [
      {
        component: "ScrollZoom",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "Het beeld of de video (verplicht)." },
          { naam: "from", type: "number", standaard: "0.7", uitleg: "Beginschaal." },
          { naam: "radius", type: "number", standaard: "32", uitleg: "Beginronding in px." },
          KLASSE,
        ],
      },
    ],
  },
  "tracing-beam": {
    uitleg:
      "Een lijn naast je artikel die zich vult terwijl je leest, met een gloeiende kop die meeloopt. Laat zien hoe ver je bent in een verhaal, changelog of stappenplan. Werkt in de pagina en in een scrollvak.",
    props: [
      {
        component: "TracingBeam",
        rijen: [
          { naam: "colors", type: "[string, string]", standaard: "[\"#6366f1\", \"#38bdf8\"]", uitleg: "Begin- en eindkleur." },
          { naam: "children", type: "ReactNode", uitleg: "De inhoud naast de lijn." },
          KLASSE,
        ],
      },
    ],
  },
  "logo-carousel": {
    uitleg:
      "Een rij vaste plekken waarin logo's om de beurt wisselen: het oude zakt vervagend weg, het nieuwe komt van onderen op, plek voor plek iets later. Rustiger dan een lopende band en past in elke breedte.",
    props: [
      {
        component: "LogoCarousel",
        rijen: [
          { naam: "logos", type: "ReactNode[]", uitleg: "De logo's (verplicht)." },
          { naam: "columns", type: "number", standaard: "3", uitleg: "Aantal plekken naast elkaar." },
          { naam: "interval", type: "number", standaard: "2800", uitleg: "Tijd per wissel in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "dot-globe": {
    uitleg:
      "Een draaiende wereldbol van stippen met gloeiende markeringen die pulseren, op één canvas. Sleep om zelf te draaien; stippen aan de achterkant vervagen voor echte diepte. Stopt buiten beeld.",
    props: [
      {
        component: "DotGlobe",
        rijen: [
          { naam: "dots", type: "number", standaard: "1100", uitleg: "Aantal stippen." },
          { naam: "color", type: "string", standaard: "\"#94a3b8\"", uitleg: "Kleur van de stippen (hex)." },
          { naam: "markers", type: "{ lat, lng }[]", uitleg: "Plekken die pulseren." },
          { naam: "markerColor", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de markeringen (hex)." },
          { naam: "speed", type: "number", standaard: "1", uitleg: "Draaisnelheid; 0 is stil." },
          KLASSE,
        ],
      },
    ],
  },
  "swipe-cards": {
    uitleg:
      "Een stapel kaarten die je weg kunt vegen: sleep naar links of rechts en de kaart vliegt weg en schuift achteraan. Met knoppen voor wie liever klikt; onSwipe vertelt welke kaart welke kant op ging.",
    props: [
      {
        component: "SwipeCards",
        rijen: [
          { naam: "cards", type: "ReactNode[]", uitleg: "De kaarten (verplicht)." },
          { naam: "onSwipe", type: "(index: number, direction: \"left\" | \"right\") => void", uitleg: "Na elke veeg." },
          KLASSE,
        ],
      },
    ],
  },
  "morphing-text": {
    uitleg:
      "Woorden die in elkaar overvloeien: het oude woord vervaagt terwijl het nieuwe scherp wordt, en een SVG-filter maakt van de overgang één vloeiende vorm. Bij beweging verminderen wisselen de woorden zonder overgang.",
    props: [
      {
        component: "MorphingText",
        rijen: [
          { naam: "texts", type: "string[]", uitleg: "De woorden (verplicht)." },
          { naam: "morphTime", type: "number", standaard: "1.2", uitleg: "Duur van een overgang in seconden." },
          { naam: "cooldown", type: "number", standaard: "1.8", uitleg: "Pauze per woord in seconden." },
          KLASSE,
        ],
      },
    ],
  },
  "circular-text": {
    uitleg:
      "Tekst in een cirkel die langzaam ronddraait, met ruimte in het midden voor een icoon of logo. De letters worden precies over de omtrek verdeeld; puur CSS, ook als servercomponent.",
    props: [
      {
        component: "CircularText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst rondom (verplicht)." },
          { naam: "size", type: "number", standaard: "160", uitleg: "Doorsnede in px." },
          { naam: "duration", type: "number", standaard: "18", uitleg: "Seconden per rondje." },
          { naam: "reverse", type: "boolean", standaard: "false", uitleg: "Tegen de klok in." },
          { naam: "children", type: "ReactNode", uitleg: "Inhoud in het midden." },
          KLASSE,
        ],
      },
    ],
  },
  "stroke-text": {
    uitleg:
      "Grote, alleen omlijnde letters die bij hover van links naar rechts vollopen met kleur. Puur CSS met text-stroke en background-clip; de lijn neemt je tekstkleur over.",
    props: [
      {
        component: "StrokeText",
        rijen: [
          { naam: "as", type: "\"h1\" | \"h2\" | \"h3\" | \"p\" | \"span\"", standaard: "\"h2\"", uitleg: "Het element." },
          { naam: "strokeWidth", type: "number", standaard: "1.5", uitleg: "Dikte van de lijn in px." },
          { naam: "fillColor", type: "string", uitleg: "Kleur van de vulling; standaard de tekstkleur." },
          KLASSE,
        ],
      },
    ],
  },
  "line-reveal": {
    uitleg:
      "Een kop waarvan elke regel van onderen uit een masker omhoog schuift, één voor één, zodra hij in beeld komt. Schermlezers lezen de hele zin; bij beweging verminderen staat alles meteen goed.",
    props: [
      {
        component: "LineReveal",
        rijen: [
          { naam: "lines", type: "string[]", uitleg: "De regels (verplicht)." },
          { naam: "as", type: "\"h1\" | \"h2\" | \"h3\" | \"p\"", standaard: "\"h2\"", uitleg: "Het element." },
          { naam: "stagger", type: "number", standaard: "120", uitleg: "Tijd tussen twee regels in ms." },
          { naam: "delay", type: "number", standaard: "0", uitleg: "Wachttijd voor de eerste regel in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "sparkles-text": {
    uitleg:
      "Kleine sterretjes die op willekeurige plekken rond een woord opflonkeren, draaien en weer verdwijnen. Twee kleuren en een instelbaar aantal; staat stil bij beweging verminderen.",
    props: [
      {
        component: "SparklesText",
        rijen: [
          { naam: "colors", type: "[string, string]", standaard: "[\"#a78bfa\", \"#f472b6\"]", uitleg: "De twee kleuren." },
          { naam: "count", type: "number", standaard: "10", uitleg: "Aantal sterretjes tegelijk." },
          KLASSE,
        ],
      },
    ],
  },
  "text-3d": {
    uitleg:
      "Een woord met echte diepte: lagen achter elkaar vormen een blok dat naar je cursor kantelt. De voorkant neemt je tekstkleur, de zijkant kies je zelf en schaduwt vanzelf af.",
    props: [
      {
        component: "Text3D",
        rijen: [
          { naam: "text", type: "string", uitleg: "Het woord (verplicht)." },
          { naam: "layers", type: "number", standaard: "14", uitleg: "Aantal lagen." },
          { naam: "depth", type: "number", standaard: "1.6", uitleg: "Afstand tussen lagen in px." },
          { naam: "sideColor", type: "string", standaard: "\"#4f46e5\"", uitleg: "Kleur van de zijkanten." },
          KLASSE,
        ],
      },
    ],
  },
  "split-flap": {
    uitleg:
      "Een klapbord zoals op het station: elke letter bladert door het alfabet tot hij op zijn plek valt, daarna volgt het volgende woord. Ondersteunt hoofdletters, cijfers en een paar leestekens.",
    props: [
      {
        component: "SplitFlap",
        rijen: [
          { naam: "words", type: "string[]", uitleg: "De woorden (verplicht)." },
          { naam: "length", type: "number", uitleg: "Aantal vakjes; standaard het langste woord." },
          { naam: "interval", type: "number", standaard: "2600", uitleg: "Pauze per woord in ms." },
          { naam: "speed", type: "number", standaard: "55", uitleg: "Milliseconden per klap." },
          KLASSE,
        ],
      },
    ],
  },
  "draw-text": {
    uitleg:
      "Een woord dat zichzelf schrijft: eerst tekent de omtrek van elke letter zich, daarna loopt de vulling in. Een SVG die zich aan de tekst aanpast, met elk lettertype en je tekstkleur.",
    props: [
      {
        component: "DrawText",
        rijen: [
          { naam: "text", type: "string", uitleg: "Het woord (verplicht)." },
          { naam: "duration", type: "number", standaard: "2.6", uitleg: "Duur van het tekenen in seconden." },
          { naam: "strokeWidth", type: "number", standaard: "1.2", uitleg: "Dikte van de lijn." },
          KLASSE,
        ],
      },
    ],
  },
  "proximity-text": {
    uitleg:
      "Letters die reageren op je cursor: hoe dichterbij, hoe hoger en groter ze worden, in een vloeiende golf met optioneel een accentkleur. Posities worden één keer gemeten, dus het blijft licht.",
    props: [
      {
        component: "ProximityText",
        rijen: [
          { naam: "text", type: "string", uitleg: "De tekst (verplicht)." },
          { naam: "radius", type: "number", standaard: "120", uitleg: "Bereik van de cursor in px." },
          { naam: "strength", type: "number", standaard: "0.45", uitleg: "Hoeveel een letter groeit." },
          { naam: "accent", type: "string", uitleg: "Kleur van letters dicht bij de cursor." },
          KLASSE,
        ],
      },
    ],
  },
  "fit-text": {
    uitleg:
      "Tekst die precies de breedte van zijn vak vult, op elk scherm. Meet zich opnieuw als het vak verandert of het lettertype laadt, met een minimum en maximum lettergrootte.",
    props: [
      {
        component: "FitText",
        rijen: [
          { naam: "min", type: "number", standaard: "12", uitleg: "Kleinste lettergrootte in px." },
          { naam: "max", type: "number", standaard: "480", uitleg: "Grootste lettergrootte in px." },
          { naam: "children", type: "ReactNode", uitleg: "De tekst, op één regel." },
          KLASSE,
        ],
      },
    ],
  },
  "rainbow-button": {
    uitleg:
      "Een zwarte knop met een rand van regenboogkleuren die rustig rondloopt en dezelfde kleuren als zachte gloed eronder. Puur CSS met twee achtergrondlagen, ook als servercomponent.",
    props: [
      {
        component: "RainbowButton",
        rijen: [
          { naam: "colors", type: "string[]", uitleg: "De kleuren; houd de eerste en laatste gelijk." },
          { naam: "...props", type: "ButtonHTMLAttributes", uitleg: "Alle attributen van een knop." },
          KLASSE,
        ],
      },
    ],
  },
  "push-button": {
    uitleg:
      "Een knop met een echte onderkant: hij komt iets omhoog als je erover gaat en zakt in als je klikt, met een schaduw die meeveert. Geef één kleur mee; de rand wordt er donkerder van gemengd.",
    props: [
      {
        component: "PushButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#4f46e5\"", uitleg: "Kleur van de voorkant." },
          { naam: "...props", type: "ButtonHTMLAttributes", uitleg: "Alle attributen van een knop." },
          KLASSE,
        ],
      },
    ],
  },
  "like-button": {
    uitleg:
      "Een hartje dat bij een klik opveert met een ring en acht vonkjes eromheen, terwijl de teller omhoog rolt. Nog een klik haalt de like weer weg; gestuurd of ongestuurd te gebruiken.",
    props: [
      {
        component: "LikeButton",
        rijen: [
          { naam: "liked / defaultLiked", type: "boolean", standaard: "false", uitleg: "Of je het leuk vindt, gestuurd of ongestuurd." },
          { naam: "count", type: "number", standaard: "0", uitleg: "Aantal likes zonder die van jou." },
          { naam: "onChange", type: "(liked: boolean) => void", uitleg: "Na elke klik." },
          KLASSE,
        ],
      },
    ],
  },
  "send-button": {
    uitleg:
      "Een verstuurknop met drie standen: het papieren vliegtuigje vliegt weg, de knop toont even Bezig en kleurt daarna groen met een vinkje. onSend mag async zijn; bij een fout valt de knop terug.",
    props: [
      {
        component: "SendButton",
        rijen: [
          { naam: "onSend", type: "() => void | Promise<void>", uitleg: "Wat er bij versturen gebeurt." },
          { naam: "label", type: "string", standaard: "\"Versturen\"", uitleg: "Tekst op de knop." },
          { naam: "sentLabel", type: "string", standaard: "\"Verzonden\"", uitleg: "Tekst na versturen." },
          KLASSE,
        ],
      },
    ],
  },
  "hold-button": {
    uitleg:
      "Voor acties die je niet per ongeluk wilt doen: houd de knop vast en hij vult zich, laat je eerder los dan loopt hij terug. De tekst kleurt mee met de vulling. Werkt met muis, touch en Spatie of Enter.",
    props: [
      {
        component: "HoldButton",
        rijen: [
          { naam: "onConfirm", type: "() => void", uitleg: "Als de knop vol is." },
          { naam: "duration", type: "number", standaard: "1400", uitleg: "Hoe lang vasthouden, in ms." },
          { naam: "label", type: "string", standaard: "\"Houd vast om te verwijderen\"", uitleg: "Tekst op de knop." },
          { naam: "doneLabel", type: "string", standaard: "\"Verwijderd\"", uitleg: "Tekst na bevestigen." },
          { naam: "tone", type: "\"danger\" | \"neutral\"", standaard: "\"danger\"", uitleg: "Rood of zwart-wit." },
          KLASSE,
        ],
      },
    ],
  },
  "swipe-button": {
    uitleg:
      "Schuif de knop naar rechts om te bevestigen, zoals bij betalen in een app. Kom je niet ver genoeg, dan veert hij terug; over de streep kleurt de baan groen. Met het toetsenbord bevestig je met Enter of Spatie.",
    props: [
      {
        component: "SwipeButton",
        rijen: [
          { naam: "onConfirm", type: "() => void", uitleg: "Na het schuiven." },
          { naam: "label", type: "string", standaard: "\"Schuif om te bevestigen\"", uitleg: "Uitleg in de baan." },
          { naam: "doneLabel", type: "string", standaard: "\"Bevestigd\"", uitleg: "Tekst na bevestigen." },
          KLASSE,
        ],
      },
    ],
  },
  "theme-toggle": {
    uitleg:
      "Een schakelaar voor licht en donker waarin de zon met een draai verandert in een maan: de stralen trekken in en een schaduw schuift over de bol. Koppel onChange aan je eigen themalogica, bijvoorbeeld next-themes.",
    props: [
      {
        component: "ThemeToggle",
        rijen: [
          { naam: "dark / defaultDark", type: "boolean", standaard: "false", uitleg: "Donker of licht, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(dark: boolean) => void", uitleg: "Na elke klik." },
          KLASSE,
        ],
      },
    ],
  },
  "expand-button": {
    uitleg:
      "Een rond icoonknopje dat bij hover of focus soepel uitschuift tot een knop met tekst. Handig in werkbalken waar ruimte schaars is; puur CSS met een grid-truc, dus ook als servercomponent.",
    props: [
      {
        component: "ExpandButton",
        rijen: [
          { naam: "icon", type: "ReactNode", uitleg: "Het icoon (verplicht)." },
          { naam: "label", type: "string", uitleg: "De tekst die uitschuift en het label voor schermlezers (verplicht)." },
          KLASSE,
        ],
      },
    ],
  },
  "trace-button": {
    uitleg:
      "Een rustige omlijnde knop waar bij hover of focus een gekleurde lijn helemaal omheen trekt. Twee SVG-rechthoeken met pathLength, puur CSS.",
    props: [
      {
        component: "TraceButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de lijn." },
          { naam: "...props", type: "ButtonHTMLAttributes", uitleg: "Alle attributen van een knop." },
          KLASSE,
        ],
      },
    ],
  },
  "terminal": {
    uitleg:
      "Een terminalvenster dat commando's teken voor teken typt, met uitvoer en geslaagde stappen eronder. Begint als het in beeld komt, loopt desgewenst opnieuw en toont alles meteen bij beweging verminderen. Schermlezers krijgen het hele verloop als tekst.",
    props: [
      {
        component: "Terminal",
        rijen: [
          { naam: "lines", type: "{ text, type?: \"command\" | \"output\" | \"success\" }[]", uitleg: "De regels; zonder type is het een commando (verplicht)." },
          { naam: "title", type: "string", standaard: "\"zsh\"", uitleg: "Titel in de balk." },
          { naam: "speed", type: "number", standaard: "42", uitleg: "Milliseconden per getypt teken." },
          { naam: "loop", type: "boolean", standaard: "true", uitleg: "Opnieuw beginnen na de laatste regel." },
          KLASSE,
        ],
      },
    ],
  },
  "code-block": {
    uitleg:
      "Een codeblok met taal en bestandsnaam, regelnummers, oplichtende regels en een kopieerknop die even een vinkje toont. Kleurt JavaScript, TypeScript en JSX licht in zonder extra pakketten.",
    props: [
      {
        component: "CodeBlock",
        rijen: [
          { naam: "code", type: "string", uitleg: "De code (verplicht)." },
          { naam: "filename", type: "string", uitleg: "Bestandsnaam in de balk." },
          { naam: "language", type: "string", standaard: "\"tsx\"", uitleg: "Label van de taal." },
          { naam: "highlight", type: "number[]", standaard: "[]", uitleg: "Regelnummers die oplichten." },
          { naam: "lineNumbers", type: "boolean", standaard: "true", uitleg: "Toon regelnummers." },
          KLASSE,
        ],
      },
    ],
  },
  "progress-ring": {
    uitleg:
      "Een cirkel die zich vult tot de waarde, met het getal in het midden dat meetelt. Puur CSS met een geregistreerde @property, dus ook als servercomponent; schermlezers horen het percentage.",
    props: [
      {
        component: "ProgressRing",
        rijen: [
          { naam: "value", type: "number", uitleg: "Van 0 tot 100 (verplicht)." },
          { naam: "size", type: "number", standaard: "140", uitleg: "Doorsnede in px." },
          { naam: "strokeWidth", type: "number", standaard: "10", uitleg: "Dikte van de ring in px." },
          { naam: "color", type: "string", standaard: "\"#6366f1\"", uitleg: "Kleur van de ring." },
          { naam: "label", type: "string", uitleg: "Tekst onder het getal." },
          KLASSE,
        ],
      },
    ],
  },
  "skeleton": {
    uitleg:
      "Laadvlakken in elke vorm met een zachte glans die eroverheen trekt, zodat de pagina al vorm heeft terwijl de inhoud nog komt. SkeletonText maakt in één keer een alinea met een kortere laatste regel.",
    props: [
      {
        component: "Skeleton",
        rijen: [
          { naam: "...props", type: "HTMLAttributes<HTMLDivElement>", uitleg: "Geef de vorm mee met klassen (hoogte, breedte, ronding)." },
          KLASSE,
        ],
      },
      {
        component: "SkeletonText",
        rijen: [
          { naam: "lines", type: "number", standaard: "3", uitleg: "Aantal regels." },
          KLASSE,
        ],
      },
    ],
  },
  "loaders": {
    uitleg:
      "Een draaiende ring, stuiterende stippen, een equalizer en twee bolletjes in een baan. Ze nemen de tekstkleur over, schalen mee met size-klassen en melden zich bij schermlezers als status.",
    props: [
      {
        component: "Spinner · DotsLoader · BarsLoader · OrbitLoader",
        rijen: [
          { naam: "label", type: "string", standaard: "\"Laden\"", uitleg: "Wat schermlezers horen." },
          KLASSE,
        ],
      },
    ],
  },
  "breadcrumbs": {
    uitleg:
      "Een kruimelpad met huisje, scheidingstekens en de huidige pagina gemarkeerd. Bij een lang pad klappen de middelste stappen in tot een knopje met een menuutje. Werkt zonder JavaScript.",
    props: [
      {
        component: "Breadcrumbs",
        rijen: [
          { naam: "items", type: "{ label, href? }[]", uitleg: "De stappen; de laatste is de huidige pagina (verplicht)." },
          { naam: "max", type: "number", standaard: "4", uitleg: "Maximaal aantal zichtbare stappen." },
          { naam: "home", type: "boolean", standaard: "true", uitleg: "Toon een huisje bij de eerste stap." },
          KLASSE,
        ],
      },
    ],
  },
  "pagination": {
    uitleg:
      "Paginanummers met een donker blokje dat naar de gekozen pagina glijdt. Altijd zeven plekken met puntjes waar nodig, zodat de rij niet verspringt. De functie paginaReeks is los te gebruiken.",
    props: [
      {
        component: "Pagination",
        rijen: [
          { naam: "total", type: "number", uitleg: "Aantal pagina's (verplicht)." },
          { naam: "page / defaultPage", type: "number", standaard: "1", uitleg: "De huidige pagina, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(page: number) => void", uitleg: "Na elke keuze." },
          KLASSE,
        ],
      },
    ],
  },
  "kbd": {
    uitleg:
      "Toetsen met een dikkere onderrand, zoals op een echt toetsenbord. KbdCombo zet er een paar achter elkaar met plusjes, voor sneltoetsen in menu's, tooltips en uitleg.",
    props: [
      {
        component: "Kbd",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "De toets, bijvoorbeeld ⌘ of Esc." },
          KLASSE,
        ],
      },
      {
        component: "KbdCombo",
        rijen: [
          { naam: "keys", type: "string[]", uitleg: "De toetsen van de combinatie (verplicht)." },
          KLASSE,
        ],
      },
    ],
  },
  "status-badge": {
    uitleg:
      "Een compact label met gekleurd stipje voor statussen als Live, In review of Mislukt. Vijf tinten voor licht en donker; het stipje kan pulseren voor iets dat nu gebeurt.",
    props: [
      {
        component: "StatusBadge",
        rijen: [
          { naam: "tone", type: "\"success\" | \"warning\" | \"error\" | \"info\" | \"neutral\"", standaard: "\"neutral\"", uitleg: "De kleur." },
          { naam: "pulse", type: "boolean", standaard: "false", uitleg: "Laat het stipje pulseren." },
          { naam: "dot", type: "boolean", standaard: "true", uitleg: "Toon het stipje." },
          KLASSE,
        ],
      },
    ],
  },
  "sidebar-nav": {
    uitleg:
      "Een zijbalk met iconen, labels en tellers, en een blokje dat naar het actieve item glijdt. Klapt in tot alleen iconen (met een stipje voor tellers en het label als tooltip) en weer uit.",
    props: [
      {
        component: "SidebarNav",
        rijen: [
          { naam: "items", type: "{ label, icon, badge?, href? }[]", uitleg: "De menu-items (verplicht)." },
          { naam: "brandMark / brandName", type: "ReactNode / string", standaard: "\"Reactly\"", uitleg: "Beeldmerk en naam bovenaan." },
          { naam: "footer", type: "ReactNode", uitleg: "Inhoud onderaan, zoals een profiel." },
          { naam: "active / defaultActive", type: "number", standaard: "0", uitleg: "Het actieve item, gestuurd of ongestuurd." },
          { naam: "onSelect", type: "(index: number) => void", uitleg: "Bij een klik op een item." },
          { naam: "defaultCollapsed", type: "boolean", standaard: "false", uitleg: "Begin ingeklapt." },
          KLASSE,
        ],
      },
    ],
  },
  "carousel": {
    uitleg:
      "Een slider op basis van native scroll-snap: veegt soepel op telefoons, met pijlen, bolletjes die meelopen en automatisch doorschuiven dat pauzeert zodra je erop wijst of focust. Dia's naast de actieve vervagen iets.",
    props: [
      {
        component: "Carousel",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "De dia's (verplicht)." },
          { naam: "autoplay", type: "number", standaard: "0", uitleg: "Automatisch doorschuiven in ms; 0 is uit." },
          { naam: "slideWidth", type: "string", standaard: "\"85%\"", uitleg: "Breedte van een dia." },
          KLASSE,
        ],
      },
    ],
  },
  "hover-card": {
    uitleg:
      "Een kaartje dat na een korte pauze opent als je over een naam of link gaat, met een profiel, product of artikel. Blijft open als je erheen beweegt, opent ook bij focus en sluit met Escape.",
    props: [
      {
        component: "HoverCard",
        rijen: [
          { naam: "children", type: "ReactNode", uitleg: "Het element waar je overheen gaat (verplicht)." },
          { naam: "content", type: "ReactNode", uitleg: "De inhoud van het kaartje; gebruik spans (verplicht)." },
          { naam: "side", type: "\"top\" | \"bottom\"", standaard: "\"bottom\"", uitleg: "Boven of onder." },
          { naam: "delay", type: "number", standaard: "280", uitleg: "Wachttijd voor openen in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "chat-thread": {
    uitleg:
      "Een gesprek dat zich vanzelf afspeelt: jouw berichten rechts, de andere kant links met eerst drie typende puntjes. Start als het in beeld komt, scrolt mee en begint desgewenst opnieuw.",
    props: [
      {
        component: "ChatThread",
        rijen: [
          { naam: "messages", type: "{ from: \"me\" | \"them\", text }[]", uitleg: "Het gesprek (verplicht)." },
          { naam: "name", type: "string", standaard: "\"Reactly\"", uitleg: "Naam bovenaan." },
          { naam: "status", type: "string", standaard: "\"Reageert binnen een uur\"", uitleg: "Regel onder de naam." },
          { naam: "loop", type: "boolean", standaard: "true", uitleg: "Opnieuw beginnen na het laatste bericht." },
          KLASSE,
        ],
      },
    ],
  },
  "file-tree": {
    uitleg:
      "Een bestandsboom met mappen die soepel open- en dichtklappen en iconen die per bestandstype kleuren. Klik een bestand om het te selecteren; je krijgt het pad terug.",
    props: [
      {
        component: "FileTree",
        rijen: [
          { naam: "items", type: "{ name, children? }[]", uitleg: "De bestanden en mappen (verplicht)." },
          { naam: "defaultOpen", type: "string[]", standaard: "[]", uitleg: "Paden van mappen die openstaan." },
          { naam: "active / defaultActive", type: "string", uitleg: "Het geselecteerde pad." },
          { naam: "onSelect", type: "(path: string) => void", uitleg: "Bij een klik op een bestand." },
          KLASSE,
        ],
      },
    ],
  },
  "data-table": {
    uitleg:
      "Een tabel met zoeken over alle kolommen en sorteren per kolom (oplopend, aflopend, uit). Getallen rechts uitgelijnd, eigen weergave per cel via render en een nette lege staat.",
    props: [
      {
        component: "DataTable",
        rijen: [
          { naam: "columns", type: "{ key, label, align?, sortable?, render? }[]", uitleg: "De kolommen (verplicht)." },
          { naam: "rows", type: "T[]", uitleg: "De rijen (verplicht)." },
          { naam: "searchable", type: "boolean", standaard: "true", uitleg: "Toon het zoekveld." },
          { naam: "searchPlaceholder", type: "string", standaard: "\"Zoeken…\"", uitleg: "Tekst in het zoekveld." },
          { naam: "emptyText", type: "string", standaard: "\"Niets gevonden\"", uitleg: "Tekst als niets past." },
          KLASSE,
        ],
      },
    ],
  },
  "calendar": {
    uitleg:
      "Een maandkalender in het Nederlands met maandag als eerste dag. Maanden schuiven in, vandaag heeft een ringetje, dagen voor minDate staan uit en met de pijltjestoetsen loop je door de dagen.",
    props: [
      {
        component: "Calendar",
        rijen: [
          { naam: "value / defaultValue", type: "Date | null", standaard: "null", uitleg: "De gekozen datum." },
          { naam: "onChange", type: "(date: Date) => void", uitleg: "Na elke keuze." },
          { naam: "minDate", type: "Date", uitleg: "Eerste kiesbare dag." },
          KLASSE,
        ],
      },
    ],
  },
  "drawer": {
    uitleg:
      "Een paneel dat van onderen inschuift, zoals in een app. Sluit door het hendeltje omlaag te slepen, met Escape of door ernaast te klikken. Zet de focus in het paneel en daarna terug, en blokkeert scrollen erachter.",
    props: [
      {
        component: "Drawer",
        rijen: [
          { naam: "open", type: "boolean", uitleg: "Of het paneel open is (verplicht)." },
          { naam: "onOpenChange", type: "(open: boolean) => void", uitleg: "Bij openen en sluiten (verplicht)." },
          { naam: "title", type: "ReactNode", uitleg: "Kop van het paneel." },
          { naam: "description", type: "ReactNode", uitleg: "Regel onder de kop." },
          { naam: "children", type: "ReactNode", uitleg: "De inhoud." },
          KLASSE,
        ],
      },
    ],
  },
  "password-input": {
    uitleg:
      "Een wachtwoordveld met een oogje om het te tonen en een meter van vier balkjes die van rood naar groen kleurt. Telt lengte, hoofd- en kleine letters, cijfers en tekens; de functie wachtwoordSterkte is los te gebruiken.",
    props: [
      {
        component: "PasswordInput",
        rijen: [
          { naam: "label", type: "string", standaard: "\"Wachtwoord\"", uitleg: "Label boven het veld." },
          { naam: "meter", type: "boolean", standaard: "true", uitleg: "Toon de sterktemeter." },
          { naam: "value / defaultValue", type: "string", uitleg: "Gestuurd of ongestuurd, zoals een gewone input." },
          { naam: "...props", type: "InputHTMLAttributes", uitleg: "Alle andere attributen van een input (behalve type)." },
          KLASSE,
        ],
      },
    ],
  },
  "tag-input": {
    uitleg:
      "Labels maken door te typen: Enter of een komma voegt toe, het kruisje of Backspace in een leeg veld haalt weg. Dubbele labels worden genegeerd en bij het maximum stopt het veld vanzelf.",
    props: [
      {
        component: "TagInput",
        rijen: [
          { naam: "value / defaultValue", type: "string[]", standaard: "[]", uitleg: "De labels, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(tags: string[]) => void", uitleg: "Na elke wijziging." },
          { naam: "label", type: "string", uitleg: "Label boven het veld." },
          { naam: "placeholder", type: "string", standaard: "\"Typ en druk op Enter\"", uitleg: "Tekst in het lege veld." },
          { naam: "max", type: "number", standaard: "8", uitleg: "Maximaal aantal labels." },
          KLASSE,
        ],
      },
    ],
  },
  "quantity-input": {
    uitleg:
      "Min- en plusknop rond een getal dat omhoog of omlaag rolt. Begrensd door min en max, met een eigen stapgrootte, en de knoppen doven uit zodra je de grens bereikt.",
    props: [
      {
        component: "QuantityInput",
        rijen: [
          { naam: "value / defaultValue", type: "number", standaard: "1", uitleg: "Het aantal, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(value: number) => void", uitleg: "Na elke wijziging." },
          { naam: "min", type: "number", standaard: "0", uitleg: "Laagste waarde." },
          { naam: "max", type: "number", standaard: "99", uitleg: "Hoogste waarde." },
          { naam: "step", type: "number", standaard: "1", uitleg: "Stapgrootte." },
          { naam: "label", type: "string", standaard: "\"Aantal\"", uitleg: "Naam voor schermlezers." },
          KLASSE,
        ],
      },
    ],
  },
  "checkbox": {
    uitleg:
      "Een echte checkbox met een vakje dat even indrukt en een vinkje dat zich van links naar rechts tekent. Werkt in elk formulier, met het toetsenbord en zonder JavaScript.",
    props: [
      {
        component: "Checkbox",
        rijen: [
          { naam: "label", type: "ReactNode", uitleg: "Tekst naast het vakje (verplicht)." },
          { naam: "description", type: "ReactNode", uitleg: "Toelichting eronder." },
          { naam: "...props", type: "InputHTMLAttributes", uitleg: "checked, defaultChecked, name, onChange en meer." },
          KLASSE,
        ],
      },
    ],
  },
  "radio-group": {
    uitleg:
      "Een groep rustige keuzerijen met toelichting: de gekozen rij krijgt een donkere rand en het bolletje springt erin. Gewone radio-inputs, dus met pijltjestoetsen en in elk formulier te gebruiken.",
    props: [
      {
        component: "RadioGroup",
        rijen: [
          { naam: "name", type: "string", uitleg: "Naam van de groep (verplicht)." },
          { naam: "options", type: "{ value, label, description?, disabled? }[]", uitleg: "De keuzes." },
          { naam: "defaultValue", type: "string", uitleg: "De keuze die vooraf aanstaat." },
          { naam: "label", type: "string", uitleg: "Kop boven de groep." },
          KLASSE,
        ],
      },
    ],
  },
  "select": {
    uitleg:
      "Een keuzelijst die er in elke browser hetzelfde uitziet: soepel uitklappen, een korte uitleg per optie en een vinkje bij de keuze. Met pijltjes, Home, End, Enter, Escape en typen om te springen.",
    props: [
      {
        component: "Select",
        rijen: [
          { naam: "options", type: "{ value, label, description? }[]", uitleg: "De opties (verplicht)." },
          { naam: "value / defaultValue", type: "string", uitleg: "De keuze, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(value: string) => void", uitleg: "Na elke keuze." },
          { naam: "label", type: "string", uitleg: "Label boven de knop." },
          { naam: "placeholder", type: "string", standaard: "\"Kies een optie\"", uitleg: "Tekst zonder keuze." },
          KLASSE,
        ],
      },
    ],
  },
  "autocomplete": {
    uitleg:
      "Suggesties tijdens het typen, met het stuk dat overeenkomt vetgedrukt. Kies met de muis of met pijltjes en Enter; Escape of ernaast klikken sluit de lijst.",
    props: [
      {
        component: "Autocomplete",
        rijen: [
          { naam: "options", type: "string[]", uitleg: "Alle mogelijke waarden (verplicht)." },
          { naam: "value / defaultValue", type: "string", standaard: "\"\"", uitleg: "De tekst, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(value: string) => void", uitleg: "Bij typen en bij een keuze." },
          { naam: "label", type: "string", uitleg: "Label boven het veld." },
          { naam: "emptyText", type: "string", standaard: "\"Geen resultaten\"", uitleg: "Tekst als niets past." },
          { naam: "limit", type: "number", standaard: "7", uitleg: "Maximaal aantal suggesties." },
          KLASSE,
        ],
      },
    ],
  },
  "auto-textarea": {
    uitleg:
      "Een tekstvak dat met je tekst meegroeit tot een maximum hoogte, met een teller en een ringetje dat zich vult. Vlak voor de limiet wordt het oranje, erover rood; doortypen mag.",
    props: [
      {
        component: "AutoTextarea",
        rijen: [
          { naam: "label", type: "string", uitleg: "Label boven het vak." },
          { naam: "limit", type: "number", standaard: "280", uitleg: "Aanbevolen maximum aantal tekens." },
          { naam: "minRows", type: "number", standaard: "3", uitleg: "Minimale hoogte in regels." },
          { naam: "...props", type: "TextareaHTMLAttributes", uitleg: "value, defaultValue, onChange, placeholder en meer." },
          KLASSE,
        ],
      },
    ],
  },
  "color-picker": {
    uitleg:
      "Kies een kleur uit een rij stalen, typ een hexcode of open via het regenboogstaaltje de kleurkiezer van het systeem. De voorvertoning en het vinkje bewegen soepel mee.",
    props: [
      {
        component: "ColorPicker",
        rijen: [
          { naam: "colors", type: "string[]", uitleg: "De stalen (hex)." },
          { naam: "value / defaultValue", type: "string", uitleg: "De kleur, gestuurd of ongestuurd." },
          { naam: "onChange", type: "(color: string) => void", uitleg: "Na elke keuze." },
          { naam: "label", type: "string", standaard: "\"Merkkleur\"", uitleg: "Titel in de kaart." },
          KLASSE,
        ],
      },
    ],
  },
  "feedback-widget": {
    uitleg:
      "Een kleine enquête: kies een van vijf gezichtjes, er klapt een tekstvak open voor toelichting en na versturen tekent een vinkje zich in het bedankje. Score en tekst krijg je via onSubmit.",
    props: [
      {
        component: "FeedbackWidget",
        rijen: [
          { naam: "question", type: "string", standaard: "\"Hoe was je ervaring?\"", uitleg: "De vraag bovenaan." },
          { naam: "onSubmit", type: "({ score, text }) => void", uitleg: "Score van 1 tot 5 en de toelichting." },
          KLASSE,
        ],
      },
    ],
  },
  "vortex": {
    uitleg:
      "Honderden deeltjes die naar het midden spiralen en zachte sporen achterlaten. Eén canvas, scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen.",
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
  },
  "background-lines": {
    uitleg:
      "Gebogen lijnen over de hele achtergrond met lichtpulsen die er rustig langs reizen. Eén SVG, puur CSS, scherp op elk scherm.",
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
  },
  "particle-network": {
    uitleg:
      "Punten die traag zweven en lijnen trekken naar hun buren, met je muis als extra knooppunt. Eén canvas, stopt buiten beeld.",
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
  },
  "grid-pattern": {
    uitleg:
      "Een fijn raster waarin steeds andere vakjes oplichten en weer doven, met vervaging naar de randen.",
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
  },
  "ripple-background": {
    uitleg:
      "Ringen die vanuit het midden rustig uitdijen, achter een logo, app-icoon of melding. Puur CSS.",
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
  },
  "spotlight-beam": {
    uitleg:
      "Een schuine lichtbundel die bij het laden binnenzwaait en op je kop blijft schijnen. Puur SVG en CSS, het mooist op donker.",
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
  },
  "hover-border-card": {
    uitleg:
      "Een zachte gloed die langs de rand meeglijdt met je muis, met een vleugje licht in de kaart zelf.",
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
  },
  "focus-cards": {
    uitleg:
      "Een raster van beeldkaarten: de kaart onder je muis komt naar voren, de andere vervagen. Voor portfolio's en cases.",
    props: [
      {
        component: "FocusCards",
        rijen: [
          { naam: "cards", type: "FocusCard[]", uitleg: "Kaarten: title, src, gradient en meta." },
          KLASSE,
        ],
      },
    ],
  },
  "depth-card": {
    uitleg:
      "Een kaart met lagen die bij muisbeweging op verschillende diepte verschuiven: een echt 3D-gevoel zonder WebGL.",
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
  },
  "testimonial-card": {
    uitleg:
      "Sterren, citaat, naam, functie en bedrijf, met initialen of een eigen foto. Ook als servercomponent.",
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
  },
  "feature-card": {
    uitleg:
      "Icoon, titel en tekst; bij hover glijdt er een kleurverloop langs de rand en licht het icoon op. Puur CSS, ook als link.",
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
  },
  "product-card": {
    uitleg:
      "Tweede beeld bij hover, label, beoordeling, kleurkeuze en een knop die bevestigt met een vinkje.",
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
  },
  "glass-card": {
    uitleg:
      "Een kaart van mat glas met een lichtreflectie die je muis volgt en een dunne lichtrand. Het mooist boven kleur.",
    props: [
      {
        component: "GlassCard",
        rijen: [
          { naam: "blur", type: "number", standaard: "18", uitleg: "Vervaging in px." },
          KLASSE,
        ],
      },
    ],
  },
  "text-reveal-scroll": {
    uitleg:
      "Een alinea waarvan de woorden van gedempt naar volle kleur gaan terwijl je scrolt. Voor je missie of grote quote.",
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
  },
  "big-marquee": {
    uitleg:
      "Twee rijen reuzentekst die tegen elkaar in schuiven, één gevuld en één als contour. Puur CSS, pauzeert bij hover.",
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
  },
  "number-flow": {
    uitleg:
      "Elke cijferkolom rolt soepel naar de nieuwe waarde. Voor wisselende prijzen, tellers en live statistieken.",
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
  },
  "glitch-text": {
    uitleg:
      "Twee kleurlagen die kort uit elkaar schieten en weer samenvallen. Voor tech, gaming en alles met een randje.",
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
  },
  "wave-text": {
    uitleg:
      "Letters die om de beurt omhoog deinen. Speels voor een knop, label of laadscherm. Puur CSS.",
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
  },
  "animated-underline": {
    uitleg:
      "Van links, vanuit het midden, of als markering achter de tekst. Puur CSS, voor navigatie en lopende tekst.",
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
  },
  "split-hover-text": {
    uitleg:
      "De letters springen bij hover omhoog en een tweede laag in accentkleur schuift erin. Voor menu's en grote links.",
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
  },
  "gradient-border-button": {
    uitleg:
      "Een donkere knop met een kleurrand die rondjes draait en bij hover feller wordt. Puur CSS.",
    props: [
      {
        component: "GradientBorderButton",
        rijen: [
          { naam: "colors", type: "string[]", standaard: "[\"#6366f1\", \"#ec4899\", \"#f59e0b\", \"#22d3ee\"]", uitleg: "Kleuren van de rand." },
          KLASSE,
        ],
      },
    ],
  },
  "fill-button": {
    uitleg:
      "De vulling groeit vanaf het punt waar je muis binnenkomt en loopt er ook zo weer uit.",
    props: [
      {
        component: "FillButton",
        rijen: [
          { naam: "fill", type: "string", standaard: "\"#0a0a0a\"", uitleg: "Kleur van de vulling." },
          KLASSE,
        ],
      },
    ],
  },
  "loading-button": {
    uitleg:
      "Drie standen die soepel in elkaar overlopen: klaar, bezig met spinner en gelukt met vinkje. Mislukt het, dan schudt hij.",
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
  },
  "confetti-button": {
    uitleg:
      "Een kleine explosie confetti vanuit de knop zelf, voor het moment van succes. Geen afhankelijkheden.",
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
  },
  "glow-button": {
    uitleg:
      "Een neongloed eronder die bij hover opbloeit, met een fijne lichtrand bovenaan. Puur CSS.",
    props: [
      {
        component: "GlowButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#8b5cf6\"", uitleg: "Kleur." },
          KLASSE,
        ],
      },
    ],
  },
  "split-button": {
    uitleg:
      "Een hoofdactie met een pijltje voor de alternatieven, in een menu dat soepel openvouwt.",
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
  },
  "icon-button": {
    uitleg:
      "Een ronde iconenknop met tooltip bij hover of focus en een ring die oplicht. Altijd met een toegankelijke naam.",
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
  },
  "infinite-cards": {
    uitleg:
      "Reviews, citaten of cases die eindeloos voorbij glijden, met vervaging aan de randen. Pauzeert bij hover.",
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
  },
  "parallax-scroll": {
    uitleg:
      "Een raster waarvan de kolommen tijdens het scrollen elk op een eigen tempo bewegen. Voor portfolio's en moodboards.",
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
  },
  "floating-icons": {
    uitleg:
      "Iconen of logo's die rond je content zweven, elk op een eigen ritme. Voor integraties en tech stacks. Puur CSS.",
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
  },
  "scroll-velocity-text": {
    uitleg:
      "Twee rijen tekst die rustig schuiven en versnellen als je harder scrolt, en dan weer uitlopen.",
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
  },
  "stagger-grid": {
    uitleg:
      "Een raster waarvan de kaarten na elkaar invliegen zodra het in beeld komt: zacht omhoog en uit de blur.",
    props: [
      {
        component: "StaggerGrid",
        rijen: [
          { naam: "stagger", type: "number", standaard: "90", uitleg: "Tijd tussen kaarten in ms." },
          KLASSE,
        ],
      },
    ],
  },
  "hover-reveal-list": {
    uitleg:
      "Een redactionele lijst met cases of projecten; bij hover volgt een voorbeeldkaart je muis.",
    props: [
      {
        component: "HoverRevealList",
        rijen: [
          { naam: "items", type: "HoverRevealItem[]", uitleg: "Regels: title, meta, image, color en href." },
          KLASSE,
        ],
      },
    ],
  },
  "floating-navbar": {
    uitleg:
      "Een zwevende navigatie die wegglijdt als je naar beneden scrolt en terugkomt als je omhoog scrolt.",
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
  },
  "dropdown-menu": {
    uitleg:
      "Een menu dat soepel openvouwt, met iconen, sneltoetsen, lijnen en een rode actie. Volledig met het toetsenbord.",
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
  },
  "tooltip": {
    uitleg:
      "Boven, onder, links of rechts, met een kleine vertraging. Werkt bij hover én focus.",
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
  },
  "modal-dialog": {
    uitleg:
      "Opent met een zachte zoom; Esc of een klik ernaast sluit, de focus gaat netjes heen en terug.",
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
  },
  "toast-stack": {
    uitleg:
      "Meldingen die rechtsonder stapelen en bij hover uitwaaieren, met een aftelbalkje. Met de hook useToasts.",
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
  },
  "stepper": {
    uitleg:
      "Afgeronde stappen krijgen een vinkje, de lijn vult zich mee en de huidige stap licht op. Klikbaar als je wilt.",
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
  },
  "rating": {
    uitleg:
      "Sterren lichten op onder je muis, springen bij een klik en werken met pijltjestoetsen. Of alleen-lezen.",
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
  },
  "otp-input": {
    uitleg:
      "Springt vanzelf door, plakken van de hele code werkt, Backspace gaat terug. Met code-aanvulling van je telefoon.",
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
  },
  "file-upload": {
    uitleg:
      "De rand gaat lopen als je iets eroverheen sleept; gekozen bestanden komen in een lijst met soort en grootte.",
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
  },
  "range-slider": {
    uitleg:
      "Gevulde baan, een greep die groeit en een ballon met de waarde. Op de echte range-input, dus toegankelijk.",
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
  },
  "search-bar": {
    uitleg:
      "Licht op bij focus, toont meteen suggesties met de gezochte letters vet. Pijltjes, Enter en Esc werken.",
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
  },
  "floating-input": {
    uitleg:
      "Het label begint in het veld en schuift bij focus of invoer naar boven. Met icoon, hulptekst en foutmelding.",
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
  },
  "choice-cards": {
    uitleg:
      "Keuzes met icoon, titel en uitleg in plaats van rondjes; één of meerdere tegelijk, toegankelijk.",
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
  },
  "hero-section": {
    uitleg:
      "Label, kop met een woord in kleur, uitleg, twee knoppen, social proof en een productvenster van pure CSS.",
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
  },
  "pricing-table": {
    uitleg:
      "De bedragen wisselen soepel bij maand of jaar en één pakket is uitgelicht. Van één tot vier kolommen.",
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
  },
  "feature-grid": {
    uitleg:
      "Kop en een raster van kenmerken met icoon, titel en tekst; de eerste groot uitgelicht.",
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
  },
  "cta-section": {
    uitleg:
      "Een diep vlak met een gloed van kleur, een raster, een stevige kop en twee knoppen.",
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
  },
  "logo-cloud": {
    uitleg:
      "Een raster van klantlogo's, rustig grijs en in kleur bij hover. Afbeeldingen of tekst-woordmerken.",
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
  },
  "stats-section": {
    uitleg:
      "Groot getal, label en toelichting, gescheiden door fijne lijnen. Combineer met NumberTicker voor beweging.",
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
  },
  "newsletter-section": {
    uitleg:
      "Veld en knop in één pil, een korte belofte en een nette bevestiging. Koppel je eigen mailtool.",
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
  },
  "footer-section": {
    uitleg:
      "Merk en korte zin, kolommen met links en een onderbalk met copyright en juridische links.",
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
  },
  "mesh-gradient": {
    uitleg:
      "Vier zachte kleurvlekken die traag door elkaar drijven, met een vleugje filmkorrel erover: de rijke, levende achtergrond van moderne productsites. Puur CSS, staat stil bij beweging verminderen.",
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
  },
  "command-palette": {
    uitleg:
      "Zoeken in groepen opdrachten, kiezen met de pijltjes, Enter om uit te voeren en Esc om te sluiten. Opent met ⌘K of Ctrl+K, of staat vast in de pagina met inline. Toegankelijk als combobox met listbox.",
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
  },
  "stat-card": {
    uitleg:
      "Label, getal, verschil in groen of rood en een vloeiende sparkline die zichzelf tekent. Geef een reeks getallen mee; de lijn schaalt mee. Puur SVG en CSS, ook als servercomponent.",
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
  },
  "letter-pull-up": {
    uitleg:
      "Elke letter schuift van onder een rand omhoog zodra de kop in beeld komt. Woorden breken netjes af en schermlezers horen de hele zin in één keer. Bij beweging verminderen staat de tekst er meteen.",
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
  },
  "reveal-card": {
    uitleg:
      "Een kaart met een tweede laag die als een cirkel openvouwt vanaf de plek waar je muis binnenkomt. Voor een voor en na, een prijs achter een teaser of extra uitleg. Werkt ook met het toetsenbord.",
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
  },
  "starfield": {
    uitleg:
      "Sterren die vanuit het midden op je af komen, alsof je door de ruimte reist; bij hover gaat het even op warpsnelheid. Eén canvas, scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen.",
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
  },
  "animated-tabs": {
    uitleg:
      "Een pil die soepel naar de gekozen tab glijdt en panelen die zacht invloeien. Volledig toegankelijk: pijltjestoetsen, Home en End en de juiste ARIA-rollen.",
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
  },
  "toggle-switch": {
    uitleg:
      "Een knop die verend overschiet, een kleur die meeloopt en optioneel iconen in de knop. Toegankelijk als role=\"switch\", met of zonder eigen state.",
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
  },
  "countdown": {
    uitleg:
      "Vier tegels (dagen, uren, minuten, seconden) waarin elk nieuw cijfer zacht op zijn plek valt. Voor lanceringen, acties en webinars; roept onComplete aan als de tijd om is.",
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
  },
  "wavy-background": {
    uitleg:
      "Lagen zachte golven die traag over elkaar heen deinen, getekend op één canvas. Scherp op elk scherm, stopt buiten beeld en staat stil bij beweging verminderen. Zet je content er gewoon in.",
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
  },
  "flip-card": {
    uitleg:
      "Draait in 3D om: bij hover met de muis, met een tik op telefoon en met Enter of spatie op het toetsenbord. Geef de kaart een vaste maat via className.",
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
  },
  "timeline": {
    uitleg:
      "De lijn vult zich terwijl je scrolt en elk punt licht op zodra je erlangs komt. Werkt in de pagina én in een eigen scrollvak. Voor roadmaps, werkwijzen en ons verhaal.",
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
  },
  "gradient-text": {
    uitleg:
      "Tekst met een kleurverloop dat traag door de letters stroomt. Werkt op elk element en blijft gewone, selecteerbare tekst. Staat stil bij beweging verminderen.",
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
  },
  "pulse-button": {
    uitleg:
      "Twee ringen die rustig uitdijen en een zachte gloed eronder: je belangrijkste knop valt op zonder te knipperen. Kleur instelbaar, puur CSS en stil bij beweging verminderen.",
    props: [
      {
        component: "PulseButton",
        rijen: [
          { naam: "color", type: "string", standaard: "\"#f97316\"", uitleg: "Kleur van de knop en de ringen." },
          KLASSE,
        ],
      },
    ],
  },
  "team-card": {
    uitleg:
      "Avatar met een ring van kleurlicht die bij hover gaat draaien, naam, rol, korte bio en links. Zonder foto worden het initialen. Voor teams, sprekers en over-ons-pagina's.",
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
  },
  "accordion": {
    uitleg:
      "Openvouwen tot precies de hoogte van de inhoud, zonder vaste maxima, met een plus die een min wordt. Eén tegelijk open of meerdere; toegankelijk met de juiste ARIA en het toetsenbord.",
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
  },
  "dot-pattern": {
    uitleg:
      "Een SVG-patroon van stippen dat naar de randen vervaagt, met optioneel een zachte gloed in het midden. Scherp op elk scherm, zonder JavaScript en zonder plaatjes.",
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
  },
  "arrow-button": {
    uitleg:
      "Een rond pijlvlak dat bij hover uitgroeit tot de hele knop, terwijl de tekst van kleur wisselt en de pijl doorschiet. Puur CSS; als <button>, of als link met href.",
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
  },
  "spotlight-text": {
    uitleg:
      "Een grote, ingetogen kop die oplicht waar je muis is. Zonder muis zwerft het licht vanzelf rustig heen en weer.",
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
  },
  "avatar-stack": {
    uitleg:
      "Overlappende avatars die bij hover uit elkaar waaieren, met de naam als tooltip en een +n-bolletje voor de rest. Voor social proof bij je CTA of het team in een kaart. Puur CSS.",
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
  },
  "copy-button": {
    uitleg:
      "Kopieert tekst naar het klembord; het icoon morpht naar een vinkje en schermlezers horen Gekopieerd. Voor installatieregels, kortingscodes en API-sleutels.",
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
  },
  "scroll-progress": {
    uitleg:
      "Een dunne balk met een gloed aan de kop die meeloopt met hoe ver je gelezen hebt. Volgt de pagina of een eigen scrollvak.",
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
  },
  "sparkles": {
    uitleg:
      "Honderden deeltjes die fonkelen en opstijgen, getekend op één canvas in plaats van honderden elementen. Scherp op elk scherm, pauzeert buiten beeld en staat stil bij beweging verminderen.",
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
  },
  "retro-grid": {
    uitleg:
      "Een synthwave-vloer die eindeloos naar je toe rolt, met een lichtende horizon in je eigen kleur. Puur CSS; zet je content er gewoon in.",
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
  },
  "light-beams": {
    uitleg:
      "Stralen die elk op hun eigen tempo langs de lijnen van een raster vallen, met een zachte gloed. Een technische, levende achtergrond voor je product. Puur CSS.",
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
  },
  "glow-card": {
    uitleg:
      "Een rand van kleurlicht die rond blijft draaien, met een zachte halo erachter die bij hover opgloeit. Perfect om je populairste pakket uit te lichten. Puur CSS.",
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
  },
  "card-stack": {
    uitleg:
      "Kaarten op een stapel; telkens schuift de voorste soepel achteraan en komt de volgende in beeld. Voor updates, reviews of kenmerken. Stopt zolang de muis erop staat.",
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
  },
  "bento-grid": {
    uitleg:
      "Kaarten van verschillende maten, elk met een eigen beeld of stukje interface als achtergrond. Bij hover zoomt het beeld in, schuift de tekst omhoog en verschijnt de link.",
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
  },
  "blur-reveal": {
    uitleg:
      "Zodra de tekst in beeld komt, wordt elk woord na elkaar scherp terwijl het omhoog schuift. Zonder JavaScript of met beweging verminderen staat de tekst er gewoon.",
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
  },
  "scramble-text": {
    uitleg:
      "Willekeurige tekens die één voor één op hun plek vallen, zodra de tekst in beeld komt of telkens bij hover. Schermlezers lezen meteen de echte tekst.",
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
  },
  "highlight-text": {
    uitleg:
      "Zodra het woord in beeld komt, trekt er een markering overheen, ook netjes over meerdere regels. Voor dat ene woord in je kop dat ertoe doet.",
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
  },
  "ripple-button": {
    uitleg:
      "Een kring van licht die uitdijt vanaf de plek waar je klikt of tikt, met een zachte druk. Werkt met muis, touch en toetsenbord.",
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
  },
  "halo-button": {
    uitleg:
      "Een lichtrand die rond blijft draaien en een halo die bij hover opgloeit: voor die ene actie die niemand mag missen. Puur CSS.",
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
  },
  "compare-slider": {
    uitleg:
      "Sleep de greep of gebruik de pijltjestoetsen om twee versies te vergelijken: een redesign, een bewerkte foto of twee ontwerpen. Met muis, touch en toetsenbord.",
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
  },
  "aurora": {
    uitleg:
      "Vervaagde kleurvlakken die elk op hun eigen tempo rond drijven, met een zachte overgang naar je pagina. Puur CSS, dus ook bruikbaar in een servercomponent.",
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
  },
  "meteors": {
    uitleg:
      "Meteoren met een gloeiende kop en een staart die vervaagt. De posities liggen vast, dus server en browser renderen precies hetzelfde. Op zijn mooist op een donker vlak.",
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
  },
  "grid-spotlight": {
    uitleg:
      "Een rasterachtergrond met een gekleurde lichtbundel die je muis volgt. Zonder muis dwaalt het licht rustig over het vlak. Eén animatielus, en alleen zolang het raster in beeld is.",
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
  },
  "spotlight-card": {
    uitleg:
      "Een zachte lichtvlek volgt je muis over het oppervlak, en de rand kleurt op dezelfde plek mee. Werkt met elke inhoud; op touch blijft de kaart gewoon rustig.",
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
  },
  "border-beam": {
    uitleg:
      "Een komeet van licht die eindeloos rond de rand loopt, met een zachte gloed. Neemt de afronding van de ouder vanzelf over; zet er twee in met een vertraging voor een dubbele straal.",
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
  },
  "tilt-card": {
    uitleg:
      "De kaart kantelt soepel mee met je muis en een glans volgt het licht. Met TiltCardItem laat je onderdelen op verschillende hoogtes boven de kaart zweven, voor echte diepte.",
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
  },
  "text-shimmer": {
    uitleg:
      "Voor koppen die glanzen of een AI die aan het nadenken is. Puur CSS; de kleuren volgen licht en donker vanzelf en je kiest zelf het element.",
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
  },
  "number-ticker": {
    uitleg:
      "Telt op met een zachte uitloop en de opmaak van je taal (1.284.000 in het Nederlands). Schermlezers horen meteen het eindgetal.",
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
  },
  "word-rotate": {
    uitleg:
      "Het oude woord glijdt omhoog en vervaagt, het nieuwe komt van onderen scherp in beeld. De breedte groeit of krimpt soepel mee, zodat de zin eromheen nooit verspringt.",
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
  },
  "typewriter": {
    uitleg:
      "Zinnen verschijnen letter voor letter en verdwijnen weer. Het tempo wisselt een beetje zodat het echt voelt, en de cursor knippert alleen als er niet getypt wordt.",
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
  },
  "shimmer-button": {
    uitleg:
      "Een donkere knop met een glanzende bovenrand, een lichtflits die er regelmatig overheen trekt en een gekleurde gloed bij hover. Puur CSS.",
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
  },
  "magnetic-button": {
    uitleg:
      "De knop trekt naar je muis, het label beweegt net iets minder mee voor diepte en een lichtvlek volgt de cursor. Veert soepel terug zodra je weggaat.",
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
  },
  "marquee": {
    uitleg:
      "Een naadloze band die horizontaal of verticaal loopt, beide kanten op. Stopt bij hover en vervaagt aan de randen. Puur CSS.",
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
  },
  "orbit": {
    uitleg:
      "Items draaien in een baan rond je logo, netjes over de cirkel verdeeld en altijd rechtop. Combineer banen met elk een eigen straal, tempo en richting.",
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
  },
  "dock": {
    uitleg:
      "Iconen groeien soepel naar je muis toe, met een label erboven en een stipje voor wat open staat. Ook met het toetsenbord te bedienen.",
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
  },
  "animated-list": {
    uitleg:
      "Nieuwe items komen bovenaan binnen terwijl de rest soepel opschuift. Loopt eindeloos door met de items die je meegeeft en toont er nooit meer dan je wilt.",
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
  },
};

export const docsVan = (slug: string): OnderdeelDocs => DOCS[slug] ?? { uitleg: "", props: [] };
