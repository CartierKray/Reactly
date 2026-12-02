"use client";

/**
 * components/site/bibliotheek/Raster.tsx
 *
 * Het overzicht: zoeken, filteren op categorie en op gratis of All Access,
 * en alle componenten als kaarten met hun live voorbeeld. De gekozen
 * categorie staat in de adresbalk (?categorie=tekst), zodat je hem kunt
 * delen en de zijbalk ernaar kan linken.
 */

import * as React from "react";
import { Search, SearchX } from "lucide-react";

import { CATEGORIEEN, ONDERDELEN, type CategorieSlug, type Toegang } from "@/lib/bibliotheek";
import { cn } from "@/lib/utils";

import { OnderdeelKaart } from "./Kaart";

const TOEGANG: { key: "alles" | Toegang; label: string }[] = [
  { key: "alles", label: "Alles" },
  { key: "gratis", label: "Gratis" },
  { key: "all-access", label: "All Access" },
];

/** Per keer zoveel kaarten tonen; de rest laadt vanzelf bij het scrollen. */
const STAP = 36;

export function Raster() {
  const [zoek, setZoek] = React.useState("");
  const [zichtbaar, setZichtbaar] = React.useState(STAP);
  const meer = React.useRef<HTMLDivElement>(null);
  const [categorie, setCategorie] = React.useState<CategorieSlug | "alles">("alles");
  const [toegang, setToegang] = React.useState<"alles" | Toegang>("alles");

  // Categorie uit en naar de adresbalk, zonder de pagina te herladen.
  React.useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("categorie");
    if (c && CATEGORIEEN.some((x) => x.slug === c)) setCategorie(c as CategorieSlug);
  }, []);
  const kiesCategorie = (c: CategorieSlug | "alles") => {
    setCategorie(c);
    const url = new URL(window.location.href);
    if (c === "alles") url.searchParams.delete("categorie");
    else url.searchParams.set("categorie", c);
    window.history.replaceState(null, "", url);
  };

  const q = zoek.trim().toLowerCase();
  const lijst = ONDERDELEN.filter(
    (o) =>
      (categorie === "alles" || o.categorie === categorie) &&
      (toegang === "alles" || o.toegang === toegang) &&
      (!q || `${o.titel} ${o.kort} ${o.trefwoorden.join(" ")}`.toLowerCase().includes(q)),
  );
  const aantal = (c: CategorieSlug) => ONDERDELEN.filter((o) => o.categorie === c).length;

  // Bij een andere zoekopdracht of filter weer bovenaan beginnen.
  React.useEffect(() => setZichtbaar(STAP), [categorie, toegang, q]);
  // Vlak voor het einde van de lijst de volgende kaarten erbij zetten.
  React.useEffect(() => {
    const el = meer.current;
    if (!el || zichtbaar >= lijst.length) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setZichtbaar((z) => z + STAP), { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [zichtbaar, lijst.length]);

  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <label className="relative md:w-80">
          <span className="sr-only">Zoek in de bibliotheek</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
          <input
            type="search"
            value={zoek}
            onChange={(e) => setZoek(e.target.value)}
            placeholder="Zoek: kaart, tekst, knop…"
            className="w-full rounded-2xl border border-line bg-surface py-3 pl-11 pr-4 text-[13.5px] text-ink shadow-card outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-subtle focus:border-line-strong focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]"
          />
        </label>
        <div role="radiogroup" aria-label="Toegang" className="inline-flex rounded-2xl border border-line bg-surface-sunken p-1">
          {TOEGANG.map((t) => (
            <button
              key={t.key}
              type="button"
              role="radio"
              aria-checked={toegang === t.key}
              onClick={() => setToegang(t.key)}
              className={cn(
                "flex-1 rounded-xl px-4 py-2 text-[12px] font-semibold transition-all duration-300 md:flex-none",
                toegang === t.key ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:text-ink",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="scrollbar-hide -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <Chip actief={categorie === "alles"} onClick={() => kiesCategorie("alles")}>
          Alle componenten <span className="tabular-nums opacity-60">{ONDERDELEN.length}</span>
        </Chip>
        {CATEGORIEEN.map((c) => (
          <Chip key={c.slug} actief={categorie === c.slug} onClick={() => kiesCategorie(c.slug)}>
            {c.titel} <span className="tabular-nums opacity-60">{aantal(c.slug)}</span>
          </Chip>
        ))}
      </div>

      <p role="status" aria-live="polite" className="mt-6 text-[12px] text-ink-subtle">
        {lijst.length} {lijst.length === 1 ? "component" : "componenten"}
      </p>

      {lijst.length > 0 ? (
        <>
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 2xl:grid-cols-3">
          {lijst.slice(0, zichtbaar).map((o, i) => (
            // Vertraging begrensd: anders verschijnt kaart 100 pas na seconden.
            <li key={o.slug} className="enter" style={{ ["--i" as string]: Math.min(i % STAP, 8), ["--stagger" as string]: "45ms", ["--in-y" as string]: "16px" }}>
              <OnderdeelKaart onderdeel={o} />
            </li>
          ))}
        </ul>
        {zichtbaar < lijst.length && (
          <div ref={meer} className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setZichtbaar((z) => z + STAP)}
              className="rounded-full border border-line bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink shadow-card transition-colors hover:border-line-strong"
            >
              Toon meer <span className="tabular-nums text-ink-subtle">({lijst.length - zichtbaar})</span>
            </button>
          </div>
        )}
        </>
      ) : (
        <div className="mt-4 grid place-items-center rounded-[1.6rem] border border-dashed border-line-strong px-6 py-16 text-center">
          <SearchX className="h-6 w-6 text-ink-subtle" aria-hidden />
          <p className="mt-3 text-[14px] font-medium text-ink">Niets gevonden</p>
          <p className="mt-1 text-[12.5px] text-ink-muted">Probeer een ander woord of een andere categorie.</p>
        </div>
      )}
    </div>
  );
}

function Chip({ actief, onClick, children }: { actief: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={actief}
      onClick={onClick}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-[background-color,color,border-color] duration-300",
        actief ? "border-ink bg-ink text-page" : "border-line bg-surface text-ink-muted hover:border-line-strong hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
