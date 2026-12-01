/**
 * components/site/Reviews.tsx  (Server Component)
 *
 * Ervaringen in drie doorlopende kolommen (één op telefoon, twee op tablet),
 * elk op een eigen tempo, met zachte vervaging boven en onder. Pure CSS,
 * pauzeert bij hover.
 *
 * Zakelijke kaarten in de stijl van een reviewplatform: vijf groene sterren,
 * de eerste zin als kop, de rest eronder, de naam en de dienst. Geen foto's,
 * geen @-namen en geen emoji's. Ervaringen over producten die Reactly niet
 * (meer) aanbiedt, zoals de oude AI-copytools, tonen we niet.
 */
import { Container, Section, SectionHeading } from "./Layout";
import Reveal from "./Reveal";
import { REVIEWS, type Review } from "@/lib/reviews";
import { cn } from "@/lib/utils";

function split<T>(list: T[], n: number) {
  const out: T[][] = Array.from({ length: n }, () => []);
  list.forEach((item, i) => out[i % n].push(item));
  return out;
}

export default function Reviews({
  eyebrow = "Ervaringen",
  title,
  lede = "Wat ondernemers zeggen over hun samenwerking met Reactly.",
  className,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  lede?: string;
  className?: string;
}) {
  const columns = split(REVIEWS.filter((r) => !VEROUDERD.test(r.body)), 3);
  const speeds = ["90s", "110s", "95s"];

  return (
    <Section id="reviews" aria-labelledby="reviews-title" className={cn("overflow-hidden", className)}>
      <Container>
        <Reveal>
          <SectionHeading
            id="reviews-title"
            eyebrow={eyebrow}
            title={
              title ?? (
                <>
                  Geliefd door <span className="text-gradient">ondernemers</span>
                </>
              )
            }
            lede={lede}
          />
        </Reveal>

        <Reveal
          className="mask-fade-y relative mt-14 grid h-[680px] grid-cols-1 gap-5 overflow-hidden md:mt-16 md:grid-cols-2 lg:h-[760px] lg:grid-cols-3"
          style={{ ["--d" as string]: "120ms" }}
        >
          {columns.map((col, c) => (
            <div key={c} className={cn("group", c === 1 && "hidden md:block", c === 2 && "hidden lg:block")}>
              <ul
                className="animate-marquee-y space-y-5 pb-5 group-hover:[animation-play-state:paused]"
                style={{ ["--marquee-duration" as string]: speeds[c], animationDirection: c === 1 ? "reverse" : "normal" }}
              >
                {[...col, ...col].map((r, i) => (
                  <ReviewCard key={i} review={r} hidden={i >= col.length} />
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/** Ervaringen over producten die Reactly niet meer aanbiedt. */
const VEROUDERD = /AI-copy|AI-assistent|AI-tools|headline|copytool|social media kits/i;

/** Emoji's en losse versieringen weg; spaties voor leestekens netjes. */
const schoon = (t: string) =>
  t
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{1F1E6}-\u{1F1FF}]/gu, "")
    .replace(/\s+([.,!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

/** De eerste zin wordt de kop, de rest de tekst eronder. */
function splitsZin(t: string): [string, string] {
  const m = t.match(/^(.+?[.!?])\s+(.+)$/);
  return m ? [m[1], m[2]] : [t, ""];
}

const DIENSTEN: [RegExp, string][] = [
  [/migratie|webshop|omzet/i, "Webshop"],
  [/SEO|zoekwoord|organische|eerste pagina/i, "SEO"],
  [/SEA|campagne|advertentie|ROAS|CPC|leads/i, "Google Ads"],
  [/TikTok|views|social/i, "Social ads"],
  [/branding|logo|merk|typografie/i, "Branding"],
  [/component/i, "Componenten"],
  [/conversie|A\/B|CRO|dashboard/i, "Conversie"],
  [/UX|mobile|design|responsive/i, "Webdesign"],
];
const dienstVan = (t: string) => DIENSTEN.find(([re]) => re.test(t))?.[1] ?? "Website";

/** Vijf sterren in de groene vakjes van een reviewplatform. */
function Sterren() {
  return (
    <span role="img" aria-label="5 van 5 sterren" className="flex gap-[3px]">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className="grid h-[18px] w-[18px] place-items-center bg-[#00b67a]">
          <svg viewBox="0 0 24 24" className="h-3 w-3 fill-white" aria-hidden>
            <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z" />
          </svg>
        </span>
      ))}
    </span>
  );
}

function ReviewCard({ review: r, hidden }: { review: Review; hidden: boolean }) {
  const tekst = schoon(r.body);
  const [kop, rest] = splitsZin(tekst);
  return (
    <li aria-hidden={hidden || undefined}>
      <figure className="rounded-[1.4rem] border border-line bg-surface p-6 shadow-[0_18px_44px_-36px_rgba(15,20,40,0.45)] transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[0_28px_60px_-40px_rgba(15,20,40,0.55)]">
        <Sterren />
        <blockquote className="mt-4">
          <p className="text-[14.5px] font-semibold leading-snug tracking-[-0.01em] text-ink">{kop}</p>
          {rest && <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">{rest}</p>}
        </blockquote>
        <figcaption className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <span className="truncate text-[13px] font-semibold text-ink">{schoon(r.author)}</span>
          <span className="shrink-0 rounded-full border border-line px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] text-ink-subtle">{dienstVan(tekst)}</span>
        </figcaption>
      </figure>
    </li>
  );
}
