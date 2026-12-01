import { courses, education, languages } from "@/data/cv";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section
      id="opleiding"
      aria-labelledby="opleiding-titel"
      className="border-t border-white/[0.06] bg-ink-2 py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHeading
          index="06"
          eyebrow="Opleiding"
          id="opleiding-titel"
          title={
            <>
              Blijven <span className="italic text-accent">leren</span>.
            </>
          }
        />

        <ol className="mt-16 border-t border-white/[0.08] lg:mt-20">
          {education.map((e, i) => (
            <Reveal
              as="li"
              key={e.id}
              delay={0.05 * i}
              className="grid gap-2 border-b border-white/[0.08] py-8 sm:grid-cols-12 sm:gap-8"
            >
              <p className="text-[0.9rem] tabular-nums text-muted sm:col-span-3 lg:col-span-2">{e.years}</p>
              <div className="sm:col-span-9 lg:col-span-7">
                <h3 className="display text-[1.9rem] leading-[1.1] sm:text-[2.2rem]">{e.title}</h3>
                <p className="mt-1.5 text-fg/85">{e.institution}</p>
                {e.note ? <p className="mt-1 text-[0.9rem] text-accent">{e.note}</p> : null}
              </div>
              <p className="text-[0.9rem] text-subtle sm:col-span-9 sm:col-start-4 lg:col-span-3 lg:col-start-auto lg:text-right">
                {e.location}
              </p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-12 grid gap-5 md:grid-cols-12">
          {courses.map((c) => (
            <Reveal key={c.id} className="rounded-[1.25rem] border border-white/[0.09] bg-ink p-7 sm:p-9 md:col-span-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="eyebrow text-subtle">Cursus</p>
                <p className="text-[0.85rem] tabular-nums text-muted">{c.date}</p>
              </div>
              <h3 className="display mt-4 text-[1.9rem] leading-[1.1]">{c.title}</h3>
              <p className="mt-1 text-fg/85">{c.institution}</p>
              <p className="mt-4 text-pretty text-[0.95rem] leading-relaxed text-muted">{c.summary}</p>
            </Reveal>
          ))}
          <Reveal delay={0.08} className="rounded-[1.25rem] border border-white/[0.09] bg-ink p-7 sm:p-9 md:col-span-4">
            <p className="eyebrow text-subtle">Talen</p>
            <ul className="mt-4 space-y-1">
              {languages.map((l) => (
                <li key={l} className="display text-[1.9rem] leading-[1.15]">
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
