import { ArrowUpRight } from "lucide-react";

import { company, ventures } from "@/data/cv";
import { cn } from "@/lib/cn";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const dot: Record<string, string> = {
  beterlease: "bg-accent",
  reactly: "bg-champagne",
};

export function Ventures() {
  return (
    <section
      id="ondernemerschap"
      aria-labelledby="ondernemerschap-titel"
      className="grain border-y border-white/[0.06] bg-ink-2 py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Ondernemerschap"
          id="ondernemerschap-titel"
          title={
            <>
              Eén onderneming, <span className="italic text-accent">twee merken</span>.
            </>
          }
          lead="Capital Performance is mijn eigen onderneming en het fundament onder mijn commerciële en digitale activiteiten. Daaronder bouw ik aan BeterLease.nl en Reactly.nl."
        />

        {/* Moederonderneming */}
        <Reveal className="relative mt-16 lg:mt-20">
          <article className="rounded-[1.25rem] border border-white/[0.1] bg-ink p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="eyebrow text-accent">Eigen onderneming · sinds {company.since}</p>
              <p className="text-[0.82rem] text-subtle">
                {company.role} · {company.location}
              </p>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h3 className="display text-[3rem] sm:text-[4.2rem] lg:col-span-6">{company.name}</h3>
              <p className="text-pretty leading-relaxed text-muted lg:col-span-6">{company.description}</p>
            </div>
          </article>
        </Reveal>

        {/* Verbindingslijnen (vanaf md): moeder → twee merken */}
        <div aria-hidden className="relative hidden h-14 md:block">
          <span className="absolute left-1/2 top-0 h-7 w-px bg-white/15" />
          <span className="absolute left-1/4 right-1/4 top-7 h-px bg-white/15" />
          <span className="absolute left-1/4 top-7 h-7 w-px bg-white/15" />
          <span className="absolute right-1/4 top-7 h-7 w-px bg-white/15" />
        </div>
        <div aria-hidden className="mx-auto h-8 w-px bg-white/15 md:hidden" />

        <ul className="grid gap-5 md:grid-cols-2">
          {ventures.map((v, i) => (
            <Reveal as="li" key={v.id} delay={0.08 * i}>
              <article className="group flex h-full flex-col rounded-[1.25rem] border border-white/[0.1] bg-ink p-7 transition-colors duration-500 hover:border-white/20 sm:p-9">
                <div className="flex items-center justify-between gap-4">
                  <p className="eyebrow flex items-center gap-2.5 text-muted">
                    <span aria-hidden className={cn("size-2 rounded-full", dot[v.id] ?? "bg-accent")} />
                    {v.tagline}
                  </p>
                  {v.url ? (
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="-my-2 inline-flex items-center gap-1 py-2 text-[0.82rem] text-muted transition-colors hover:text-fg"
                      aria-label={`Bezoek ${v.name} (opent in een nieuw tabblad)`}
                    >
                      {v.domain}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  ) : null}
                </div>
                <h3 className="display mt-6 text-[2.6rem] sm:text-[3rem]">{v.name}</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted">{v.description}</p>
                <ul className="mt-8 grid gap-0 border-t border-white/[0.07]">
                  {v.services.map((s) => (
                    <li key={s} className="flex items-center gap-3 border-b border-white/[0.07] py-3 text-[0.95rem] text-fg/90">
                      <span aria-hidden className="h-px w-4 bg-white/30" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[0.8rem] text-subtle">Onderdeel van {company.name}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
