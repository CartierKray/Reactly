"use client";

import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";

import { pdfOptions, person, ventures } from "@/data/cv";

import { Monogram } from "./Nav";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  const reactly = ventures.find((v) => v.id === "reactly");

  return (
    <>
      <section id="contact" aria-labelledby="contact-titel" className="grain relative overflow-hidden py-24 sm:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted">
              <span className="text-accent">07</span>
              <span aria-hidden className="h-px w-8 bg-white/20" />
              Contact
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="contact-titel" className="display mt-8 text-balance text-[3.4rem] leading-[0.92] sm:text-[6rem] lg:text-[8rem]">
              Laten we <span className="italic text-accent">kennismaken</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Voor een functie, een opdracht of een samenwerking: stuur me gerust een bericht. Ik hoor graag waar je
              aan werkt.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-14 border-t border-white/[0.1] pt-10">
            <p className="eyebrow text-subtle">E-mail</p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${person.email}`}
                className="link-underline break-all text-[1.35rem] font-light tracking-tight text-fg sm:text-[2rem] lg:text-[2.6rem]"
              >
                {person.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn btn-ghost min-h-11 shrink-0 self-start px-4 text-[0.84rem] sm:self-auto"
                aria-live="polite"
              >
                {copied ? <Check className="size-4 text-accent" aria-hidden /> : <Copy className="size-4" aria-hidden />}
                {copied ? "Gekopieerd" : "Kopieer adres"}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${person.email}`} className="btn btn-primary">
              <Mail className="size-4" aria-hidden />
              Stuur een e-mail
            </a>
            <a href={pdfOptions.publicPath} download={pdfOptions.fileName} className="btn btn-ghost">
              <ArrowDownToLine className="size-4" aria-hidden />
              Download mijn CV
            </a>
            {person.linkedin ? (
              <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                LinkedIn
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            ) : null}
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-white/[0.07]">
        <div className="container-x flex flex-col gap-6 py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] text-[0.85rem] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <Monogram className="size-8 text-[0.9rem] text-fg" />
            <span>
              © {new Date().getFullYear()} {person.name} · {person.city}
            </span>
          </div>
          <div className="flex items-center gap-6">
            {reactly?.url ? (
              <a href={reactly.url} target="_blank" rel="noopener noreferrer" className="inline-block py-2 transition-colors hover:text-fg">
                {reactly.name}
              </a>
            ) : null}
            <a href="#top" className="inline-block py-2 transition-colors hover:text-fg">
              Terug naar boven ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
