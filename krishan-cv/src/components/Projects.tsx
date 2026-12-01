import { ArrowUpRight } from "lucide-react";

import { projects } from "@/data/cv";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projecten" aria-labelledby="projecten-titel" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow="Projecten"
          id="projecten-titel"
          title={
            <>
              Digitale producten, <span className="italic text-accent">zelf gebouwd</span>.
            </>
          }
          lead="Een selectie van persoonlijke en zakelijke projecten, van idee tot werkende webapplicatie."
        />

        <ul className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={0.08 * i}>
              <article className="flex h-full flex-col rounded-[1.25rem] border border-white/[0.09] bg-ink-2 p-7 sm:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span aria-hidden className="display text-[3.5rem] leading-none text-white/15">{String(i + 1).padStart(2, "0")}</span>
                  {p.url ? (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost min-h-10 px-4 text-[0.82rem]"
                      aria-label={`Bekijk ${p.domain ?? p.name} (opent in een nieuw tabblad)`}
                    >
                      {p.domain}
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  ) : null}
                </div>

                <p className="eyebrow mt-8 text-accent">{p.type}</p>
                <h3 className="display mt-3 text-[2.4rem] leading-[1] sm:text-[2.9rem]">{p.name}</h3>
                <p className="mt-4 text-pretty leading-relaxed text-muted">{p.summary}</p>

                <ul className="mt-8 space-y-2.5 border-t border-white/[0.07] pt-6 text-[0.95rem] text-fg/90">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span aria-hidden className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-accent" />
                      <span className="text-pretty">{f}</span>
                    </li>
                  ))}
                </ul>

                <ul aria-label="Gebruikte technologie" className="mt-auto flex flex-wrap gap-2 pt-8">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-white/[0.12] px-3 py-1 text-[0.78rem] text-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
