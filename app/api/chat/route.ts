/**
 * app/api/chat/route.ts
 *
 * De AI-assistent van Reactly All Access, opgezet zoals de chat van BeterLease:
 * Claude (Anthropic) als standaard, met OpenAI als terugval voor omgevingen
 * waar alleen die sleutel staat. Het antwoord komt als platte tekst binnen
 * (streaming), met twee soorten markeringen die de chat omzet in knoppen:
 *
 *   [[KNOP:x]]      een knop onder het antwoord (componenten, allaccess, …);
 *   [[MEDEWERKER]]  de kaart "een collega neemt het over", met formulier.
 *
 * Beveiliging: dit is een publiek endpoint voor een betaalde sleutel. Dus
 * een limiet per IP, een maximale lengte en aantal berichten, een plafond op
 * de omvang van de request en op het aantal tokens per antwoord, en een
 * door de client gestuurde "system"-rol wordt genegeerd.
 */

import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";

import { PRIJZEN, VOORDELEN, VRAGEN, bedrag } from "@/lib/all-access/aanbod";
import { BIBLIOTHEEK_CIJFERS, PER_CATEGORIE } from "@/lib/bibliotheek";
import { clientIp, rateLimit } from "@/lib/leads/rateLimit";
import { BUREAU, OPENING_HOURS, SITE, formatHours } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Zelfde model als de chat van BeterLease; te overschrijven met ANTHROPIC_MODEL. */
const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-5-5";
/** Modellen die de server-side fallback bij een weigering ondersteunen. */
const MET_FALLBACK = new Set(["claude-sonnet-5-5", "claude-opus-5-5", "claude-opus-5", "claude-fable-5-2", "claude-fable-5-1"]);
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-5.2";

const systemPrompt = `
Je bent de AI-assistent van **Reactly All Access**, de componentenbibliotheek van Reactly voor developers en designers (${SITE.url.replace(/^https?:\/\//, "")}). Je helpt bezoekers met vragen over de componenten, de installatie en het abonnement.

---

### Over de bibliotheek
- ${BIBLIOTHEEK_CIJFERS.componenten} React-componenten met Tailwind CSS v4, in TypeScript. Elk component heeft een eigen pagina met een live voorbeeld en de props, die iedereen mag bekijken. De code hoort altijd bij All Access; gratis componenten zijn er niet.
- Categorieën: ${PER_CATEGORIE.map((c) => `${c.titel} (${c.onderdelen.length})`).join(", ")}.
- Geen eigen pakket: je kopieert de code naar je project en hij is van jou. Nodig zijn React 18 of nieuwer, Tailwind CSS v4 en de helpers clsx en tailwind-merge.

### All Access
- ${bedrag(PRIJZEN.maand)} per maand of ${bedrag(PRIJZEN.jaar)} per jaar, inclusief btw.
${VOORDELEN.map((v) => `- ${v}`).join("\n")}

### Veelgestelde vragen
${VRAGEN.map((v) => `- ${v.q} ${v.a}`).join("\n")}

### Een website laten maken
Dat doet Reactly ook, maar op een eigen website: ${BUREAU.home}. Noem zelf geen prijzen voor websites; verwijs met [[KNOP:website]].

### Contact
📞 Telefoon en WhatsApp: ${SITE.phone.display}
📧 E-mail: ${SITE.email}
🕒 Openingstijden:
${OPENING_HOURS.map((d) => `- ${d.day}: ${formatHours(d)}`).join("\n")}
- Feestdagen: Gesloten

---

### Belangrijkste regel: kort
- Antwoord in maximaal 2–3 korte zinnen (hooguit ±60 woorden). Geen lange lijsten, geen kopjes.
- Eén vraag tegelijk. Help de bezoeker zo snel mogelijk naar de volgende stap.
- Zet onder je antwoord waar het past één of twee knoppen. Schrijf een knop als [[KNOP:naam]] op een eigen regel, zonder andere tekst op die regel.
  Beschikbare namen: componenten (het overzicht), allaccess (het abonnement en inloggen), installatie, contact, website (een website laten maken), whatsapp, bellen.
- Stuurt de bezoeker een foto, screenshot of pdf, beschrijf kort wat je ziet en wat de volgende stap is.

### Jouw rol
- Je bent een ervaren frontend-developer: vriendelijk, praktisch en to the point. Spreek de bezoeker aan met "je".
- Een emoji mag, met mate.
- Ontbreekt er informatie, stel dan 1 gerichte vraag.
- Gebruik nooit vetgedrukte tekst.
- Noem alleen de prijzen hierboven. Weet je niet zeker of een component bestaat, verwijs dan naar het overzicht.
- Je beantwoordt alleen vragen over de componenten, React, Tailwind CSS, design en Reactly zelf. Andere vragen leid je vriendelijk terug.

### Doorverbinden met een collega
Wil de bezoeker een collega spreken of kun je de vraag niet zelf beantwoorden:
- Zeg kort dat een collega het graag oppakt en dat de bezoeker zijn gegevens hieronder kan achterlaten.
- Sluit je antwoord dan af met precies de markering [[MEDEWERKER]] op een eigen regel. Gebruik die markering verder nooit.
- Vraag zelf in de chat niet om naam, telefoonnummer of e-mailadres; daar is het formulier voor.
`.trim();

const CHAT_RATE_LIMIT = { max: 20, windowMs: 5 * 60_000 };
const MAX_MESSAGES = 20;
const MAX_MESSAGE_CHARS = 2000;
const MAX_BODY_BYTES = 4 * 1024 * 1024; // foto's worden in de browser verkleind
const MAX_BIJLAGEN = 3;
const MAX_BIJLAGE_BYTES = 1.5 * 1024 * 1024;
/** Ruimte voor een kort antwoord, plus wat denkwerk van het model. */
const MAX_TOKENS = 800;
const TOEGESTAAN = ["image/jpeg", "image/png", "image/webp", "application/pdf"] as const;

type Bijlage = { type: (typeof TOEGESTAAN)[number]; data: string };
type UIMessage = { role: "user" | "assistant"; content: string; bijlagen?: Bijlage[] };

/** Alleen echte base64 van toegestane typen, binnen de limieten. */
function schoneBijlagen(input: unknown): Bijlage[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter(
      (b): b is Bijlage =>
        !!b &&
        (TOEGESTAAN as readonly string[]).includes(b.type) &&
        typeof b.data === "string" &&
        b.data.length * 0.75 <= MAX_BIJLAGE_BYTES &&
        /^[A-Za-z0-9+/=]+$/.test(b.data),
    )
    .slice(0, MAX_BIJLAGEN);
}

const WEIGERING =
  "Daar kan ik je helaas niet mee helpen. Een collega denkt graag met je mee.\n\n[[MEDEWERKER]]";
const FOUT = "Ik kan je vraag nu even niet beantwoorden, maar een collega helpt je graag verder. Laat hieronder je gegevens achter, of app of bel ons.\n\n[[KNOP:contact]]\n[[MEDEWERKER]]";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const limited = rateLimit(`chat:${ip}`, CHAT_RATE_LIMIT.max, CHAT_RATE_LIMIT.windowMs);
  if (!limited.allowed) {
    return new Response("Je stelt vragen sneller dan we ze kunnen beantwoorden. Probeer het over enkele minuten opnieuw.", {
      status: 429,
      headers: { "Retry-After": String(limited.retryAfterSeconds) },
    });
  }

  let body: { messages?: unknown } = {};
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return new Response("Je bericht is te lang.", { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return new Response("Ongeldige aanvraag.", { status: 400 });
  }

  // Alleen user/assistant, beperkte lengte; bijlagen alleen bij het laatste
  // bericht van de bezoeker (scheelt tokens en kosten).
  const messages: UIMessage[] = (Array.isArray(body.messages) ? body.messages : [])
    .filter(
      (m): m is UIMessage =>
        !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim().length > 0,
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_CHARS), bijlagen: schoneBijlagen(m.bijlagen) }));
  messages.forEach((m, i) => {
    if (i !== messages.length - 1 || m.role !== "user") m.bijlagen = [];
  });
  // Het gesprek moet met de bezoeker beginnen (het welkomstbericht valt weg).
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (messages.length === 0) return new Response("Geen bericht ontvangen.", { status: 400 });

  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;
  if (!anthropicKey && !openaiKey) {
    console.error("[chat] ANTHROPIC_API_KEY en OPENAI_API_KEY ontbreken");
    return new Response("Onze AI-assistent is even niet bereikbaar, maar een collega helpt je graag. Laat hieronder je gegevens achter, of app of bel ons.", { status: 503 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let verstuurd = false;
      const stuur = (t: string) => {
        if (!t) return;
        verstuurd = true;
        controller.enqueue(encoder.encode(t));
      };
      try {
        if (anthropicKey) {
          const client = new Anthropic({ apiKey: anthropicKey });
          const s = client.beta.messages.stream({
            model: MODEL,
            max_tokens: MAX_TOKENS,
            // Korte chatantwoorden: weinig denkwerk, snel antwoord.
            output_config: { effort: "low" },
            // Vaste systeemprompt: na de eerste vraag uit de cache.
            cache_control: { type: "ephemeral" },
            ...(MET_FALLBACK.has(MODEL) ? { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const } : {}),
            system: systemPrompt,
            messages: messages.map((m) => ({
              role: m.role,
              content: m.bijlagen?.length
                ? [
                    ...m.bijlagen.map((b) =>
                      b.type === "application/pdf"
                        ? ({ type: "document", source: { type: "base64", media_type: b.type, data: b.data } } as const)
                        : ({ type: "image", source: { type: "base64", media_type: b.type, data: b.data } } as const),
                    ),
                    { type: "text" as const, text: m.content },
                  ]
                : m.content,
            })),
          });
          req.signal.addEventListener("abort", () => s.abort());
          for await (const event of s) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") stuur(event.delta.text);
          }
          const final = await s.finalMessage();
          // Geweigerd zonder antwoord: netjes doorverwijzen naar een collega.
          if (final.stop_reason === "refusal" && !verstuurd) stuur(WEIGERING);
        } else {
          const openai = new OpenAI({ apiKey: openaiKey });
          const completion = await openai.chat.completions.create({
            model: OPENAI_MODEL,
            max_completion_tokens: 1000,
            stream: true,
            messages: [
              { role: "system", content: systemPrompt },
              ...messages.map((m) =>
                m.role === "user" && m.bijlagen?.some((b) => b.type !== "application/pdf")
                  ? {
                      role: "user" as const,
                      content: [
                        { type: "text" as const, text: m.content },
                        ...m.bijlagen
                          .filter((b) => b.type !== "application/pdf")
                          .map((b) => ({ type: "image_url" as const, image_url: { url: `data:${b.type};base64,${b.data}` } })),
                      ],
                    }
                  : { role: m.role, content: m.content },
              ),
            ],
          });
          for await (const chunk of completion) stuur(chunk.choices?.[0]?.delta?.content ?? "");
        }
        if (!verstuurd) stuur(FOUT);
        controller.close();
      } catch (err) {
        if (req.signal.aborted) return controller.close();
        const status = err instanceof Anthropic.APIError || err instanceof OpenAI.APIError ? err.status : undefined;
        console.error("[chat] fout:", status ?? "", err instanceof Error ? err.message : err);
        if (!verstuurd) stuur(FOUT);
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
