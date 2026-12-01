import { about } from "@/data/cv";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const [first, ...rest] = about.paragraphs;
  return (
    <section id="over" aria-labelledby="over-titel" className="paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="01"
          eyebrow="Over mij"
          id="over-titel"
          tone="paper"
          title={
            <>
              Techniek, commercie en <span className="italic text-accent-deep">ondernemerschap</span> — in één persoon.
            </>
          }
        />

        <div className="mt-16 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <p className="display text-[1.9rem] leading-[1.1] text-ink-fg sm:text-[2.2rem]">
                “{about.quote}”
              </p>
            </Reveal>
          </div>
          <div className="space-y-6 text-[1.05rem] leading-[1.75] text-ink-muted lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="text-pretty text-[1.2rem] leading-[1.65] text-ink-fg">{first}</p>
            </Reveal>
            {rest.map((p, i) => (
              <Reveal key={i} delay={0.04 * (i + 1)}>
                <p className="text-pretty">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden rounded-[1.25rem] border border-ink-fg/10 bg-ink-fg/10 md:grid-cols-3">
          {about.pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={0.06 * i} className="bg-paper p-7 sm:p-9">
              <p className="eyebrow text-accent-deep">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="display mt-5 text-[2.1rem]">{p.title}</h3>
              <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-ink-muted">{p.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
