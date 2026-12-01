import { Clock, Handshake, Phone, Rocket, ShieldCheck } from "lucide-react";

import { Container } from "../Layout";
import Reveal from "../Reveal";
import { TrustpilotStars } from "../Trust";
import { WhatsAppIcon } from "../WhatsAppIcon";
import OfferteWizard from "../offerte/OfferteWizard";
import { SITE } from "@/lib/site";

/**
 * components/site/diensten/AanvraagSectie.tsx
 *
 * "Vertel ons wat je wilt bereiken": de complete aanvraag in stappen
 * (diensten, doelen, situatie, planning, budget en gegevens) midden op de
 * dienstenpagina, met ernaast wat er daarna gebeurt, vertrouwen en de
 * snelle alternatieven: bellen of WhatsApp.
 */

const DAARNA = [
  { icon: Clock, titel: "Binnen 24 uur een voorstel", tekst: "Op maat, met planning en een vaste investering." },
  { icon: Handshake, titel: "Kennismaken", tekst: "Online of bij jou op locatie, zonder verplichtingen." },
  { icon: Rocket, titel: "We gaan van start", tekst: "Eén vast team, korte lijnen en elke week voortgang." },
];

export function AanvraagSectie() {
  return (
    <section id="aanvraag" aria-labelledby="aanvraag-titel" className="relative scroll-mt-20 overflow-hidden bg-surface-sunken/60 py-20 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.16),transparent)]" />
      </div>
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">
            <span aria-hidden className="h-px w-7 bg-gradient-to-r from-transparent to-ink/35" />
            Aanvraag in 2 minuten
          </p>
          <h2 id="aanvraag-titel" className="mt-5 text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[2.5rem] md:text-[3rem]">
            Vertel ons wat je <span className="text-gradient">wilt bereiken</span>
          </h2>
          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-ink-muted md:text-[15px]">
            Kies je diensten, je doelen, je planning en je budget. Hoe meer we weten, hoe scherper ons voorstel.
          </p>

          <ol className="mt-9 space-y-5">
            {DAARNA.map(({ icon: Icon, titel, tekst }, i) => (
              <li key={titel} className="flex gap-4">
                <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-surface text-ink shadow-card">
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[10px] font-semibold text-page">{i + 1}</span>
                </span>
                <span>
                  <span className="block text-[14px] font-semibold text-ink">{titel}</span>
                  <span className="block text-[13px] leading-relaxed text-ink-muted">{tekst}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-ink-muted">
            <span className="inline-flex items-center gap-2">
              <TrustpilotStars className="h-4 w-[84px]" />
              <strong className="font-semibold text-ink">4,8</strong> / 5
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" aria-hidden />
              Geen verplichtingen
            </span>
          </div>

          <div className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-card">
            <p className="text-[13px] font-semibold text-ink">Liever direct contact?</p>
            <p className="mt-1 text-[12.5px] text-ink-muted">Bel of app ons, dan denken we meteen met je mee.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={SITE.phone.href} className="btn btn-outline btn-sm">
                <Phone className="h-3.5 w-3.5" aria-hidden />
                {SITE.phone.display}
              </a>
              <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <OfferteWizard />
        </Reveal>
      </Container>
    </section>
  );
}
