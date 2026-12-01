import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";

import { Container } from "../Layout";
import { TrustpilotStars } from "../Trust";
import { SnelleAanvraag } from "./SnelleAanvraag";
import { SERVICES } from "@/lib/content";
import { DIENST_DETAILS } from "@/lib/diensten";

/**
 * components/site/diensten/DienstenHero.tsx
 *
 * De kop van de dienstenpagina: diep en filmisch, met links wat we doen,
 * vertrouwen en de negen diensten als snelkoppeling, en rechts meteen de
 * snelle aanvraag in een glazen kaart. Onderaan een band met de beloftes.
 */
export function DienstenHero() {
  return (
    <section aria-labelledby="diensten-hero-titel" className="deep noise relative isolate overflow-hidden bg-page pt-[var(--nav-h)] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/images/header-bg-3.webp" alt="" fill priority sizes="100vw" className="object-cover object-[70%_40%] opacity-35" />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,hsl(var(--page))_15%,hsl(var(--page)/0.75)_50%,hsl(var(--page)/0.35))]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[hsl(var(--page))] to-transparent" />
        <div className="absolute -left-40 top-0 h-[560px] w-[560px] bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
        <div className="absolute -right-24 bottom-0 h-[520px] w-[620px] bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-[0.12]" />
      </div>

      <Container className="grid items-start gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-20">
        <div className="lg:pt-6">
          <nav aria-label="Kruimelpad" className="enter mb-7">
            <ol className="flex items-center gap-2 text-[12px] text-white/50">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-white">
                Diensten
              </li>
            </ol>
          </nav>
          <p className="eyebrow enter" style={{ ["--i" as string]: 1 }}>
            <span aria-hidden className="h-px w-7 bg-gradient-to-r from-transparent to-white/40" />
            <span className="text-white/60">Diensten</span>
          </p>
          <h1
            id="diensten-hero-titel"
            className="enter mt-5 text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3.2rem] md:text-[3.9rem]"
            style={{ ["--i" as string]: 2 }}
          >
            Alles voor jouw <span className="text-gradient">online groei</span>, onder één dak
          </h1>
          <p className="enter mt-6 max-w-xl text-[15px] leading-relaxed text-white/70 md:text-[16.5px]" style={{ ["--i" as string]: 3 }}>
            Strategie, design, development en marketing door één vast team. Wij bouwen websites en campagnes die meetbaar meer klanten opleveren,
            en blijven daarna samen met jou doorgroeien.
          </p>

          <div className="enter mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12.5px] text-white/75" style={{ ["--i" as string]: 4 }}>
            <span className="inline-flex items-center gap-2">
              <TrustpilotStars className="h-4 w-[84px]" />
              <strong className="font-semibold text-white">4,8</strong> op Trustpilot
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-white/55" aria-hidden />
              Voorstel binnen 24 uur
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-white/55" aria-hidden />
              Vaste prijzen, geen verrassingen
            </span>
          </div>

          {/* De negen diensten als snelkoppeling naar de verkenner. */}
          <div className="enter mt-10" style={{ ["--i" as string]: 5 }}>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/45">Spring naar een dienst</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    style={{ ["--tone" as string]: DIENST_DETAILS[s.id]?.toon }}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] py-1.5 pl-1.5 pr-3.5 text-[12px] font-medium text-white/80 backdrop-blur transition-all duration-300 hover:border-[rgb(var(--tone)/0.6)] hover:bg-[rgb(var(--tone)/0.14)] hover:text-white"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-[rgb(var(--tone)/0.2)] text-[rgb(var(--tone))]">
                      <s.icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                    </span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="enter mt-10 flex flex-wrap gap-3" style={{ ["--i" as string]: 6 }}>
            <Link href="/offerte" className="btn btn-primary btn-lg group">
              Start je aanvraag
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <a href="#verkenner" className="btn btn-glass btn-lg group">
              Bekijk wat we doen
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
            </a>
          </div>
        </div>

        {/* De snelle aanvraag */}
        <div id="snel-advies" className="enter relative scroll-mt-24" style={{ ["--i" as string]: 3 }}>
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.35),transparent)] blur-2xl" />
          {/* Lichtrand buiten de kaart: binnen de kaart zou overflow-hidden hem wegknippen. */}
          <div aria-hidden className="pass-rand absolute -inset-px rounded-[calc(1.8rem+1px)] opacity-60" />
          <div className="relative overflow-hidden rounded-[1.8rem] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255/0.08),rgb(255_255_255/0.03))] shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.12)] backdrop-blur-xl">
            <span aria-hidden className="absolute right-5 top-5 hidden items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-2.5 py-1 text-[10.5px] font-semibold text-emerald-200 sm:inline-flex">
              <Sparkles className="h-3 w-3" aria-hidden />
              Reactie binnen 24 uur
            </span>
            <SnelleAanvraag />
          </div>
        </div>
      </Container>
    </section>
  );
}
