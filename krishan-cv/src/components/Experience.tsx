"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useMemo, useRef, useState } from "react";

import {
  experience,
  experienceKinds,
  formatDuration,
  formatPeriod,
  type ExperienceKind,
} from "@/data/cv";
import { cn } from "@/lib/cn";

import { SectionHeading } from "./SectionHeading";

type Filter = "alles" | ExperienceKind;

export function Experience() {
  const [filter, setFilter] = useState<Filter>("alles");
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const filters = useMemo(() => {
    const kinds = Object.keys(experienceKinds) as ExperienceKind[];
    return [
      { id: "alles" as Filter, label: "Alles", count: experience.length },
      ...kinds.map((k) => ({ id: k as Filter, label: experienceKinds[k], count: experience.filter((e) => e.kind === k).length })),
    ];
  }, []);

  const items = filter === "alles" ? experience : experience.filter((e) => e.kind === filter);

  return (
    <section id="ervaring" aria-labelledby="ervaring-titel" className="paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Werkervaring"
          id="ervaring-titel"
          tone="paper"
          title={
            <>
              Een loopbaan van <span className="italic text-accent-deep">precisie</span> naar product.
            </>
          }
          lead="Van de farmaceutische procesindustrie, via sales en accountmanagement, naar ondernemerschap en softwareontwikkeling."
        />

        <div className="mt-14 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4 text-ink-muted" id="filter-label">
                Filter
              </p>
              <div
                role="group"
                aria-labelledby="filter-label"
                className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:flex-col lg:items-start"
              >
                {filters.map((f) => {
                  const on = filter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setFilter(f.id)}
                      className={cn(
                        "inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full border px-4 text-[0.86rem] transition-colors duration-300",
                        on
                          ? "border-ink-fg bg-ink-fg text-paper"
                          : "border-ink-fg/15 text-ink-muted hover:border-ink-fg/40 hover:text-ink-fg",
                      )}
                    >
                      {f.label}
                      <span className={cn("text-[0.72rem] tabular-nums", on ? "text-paper/60" : "text-ink-muted/70")}>
                        {f.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="relative mt-10 lg:col-span-9 lg:mt-0">
            {/* Tijdlijn: grijze basislijn met een turquoise voortgangslijn */}
            <div aria-hidden className="absolute bottom-2 left-[0.3rem] top-2 w-px bg-ink-fg/12 md:left-[12.3rem]">
              <motion.div className="h-full w-full origin-top bg-accent-deep" style={{ scaleY: progress }} />
            </div>

            <ol ref={listRef} className="relative">
              <AnimatePresence initial={false} mode="popLayout">
                {items.map((job) => (
                  <motion.li
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative grid gap-3 pb-12 pl-8 last:pb-0 md:grid-cols-[11rem_1fr] md:gap-10 md:pl-0"
                  >
                    {/* Knooppunt */}
                    <span
                      aria-hidden
                      className={cn(
                        "absolute left-0 top-[0.45rem] size-[0.65rem] rounded-full border-2 transition-colors duration-300 md:left-[12rem]",
                        job.ownCompany
                          ? "border-accent-deep bg-accent-deep"
                          : "border-ink-fg/30 bg-paper group-hover:border-accent-deep",
                      )}
                    />

                    <div className="md:pt-0.5 md:text-right">
                      <p className="text-[0.9rem] font-medium tabular-nums text-ink-fg">{formatPeriod(job.period)}</p>
                      <p className="mt-0.5 text-[0.8rem] text-ink-muted">{formatDuration(job.period)}</p>
                    </div>

                    <article className="md:pl-10">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="eyebrow text-[0.64rem] text-ink-muted">{experienceKinds[job.kind]}</span>
                        {job.ownCompany ? (
                          <span className="rounded-full bg-accent-deep px-2.5 py-0.5 text-[0.68rem] font-medium text-white">
                            Eigen onderneming
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2 text-[1.3rem] font-medium leading-snug tracking-[-0.01em] text-ink-fg sm:text-[1.45rem]">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-[0.98rem] text-ink-muted">
                        <span className="text-ink-fg">{job.organization}</span> · {job.location}
                      </p>
                      {job.note ? <p className="mt-1 text-[0.88rem] text-accent-deep">{job.note}</p> : null}
                      {job.highlights.length ? (
                        <ul className="mt-4 space-y-2 text-[0.98rem] leading-relaxed text-ink-muted">
                          {job.highlights.map((h) => (
                            <li key={h} className="flex gap-3">
                              <span aria-hidden className="mt-[0.7rem] h-px w-3 shrink-0 bg-ink-fg/35" />
                              <span className="text-pretty">{h}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
