"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowDownToLine } from "lucide-react";

import { company, education, pdfOptions, person, ventures } from "@/data/cv";

import { Portrait } from "./Portrait";

const ease = [0.16, 1, 0.3, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export function Hero() {
  const winc = education.find((e) => e.id === "winc");
  const facts = [
    { label: "Eigen onderneming", value: `${company.name}, sinds ${company.since}` },
    { label: "Merken", value: ventures.map((v) => v.name).join(" · ") },
    { label: "Opleiding", value: winc ? `${winc.title}, ${winc.institution}` : "" },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-titel"
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--nav-h)+env(safe-area-inset-top))]"
    >
      {/* Fijne verticale hulplijnen: editorial raster in plaats van decoratie. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="container-x grid h-full grid-cols-4 lg:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className={`border-l border-white/[0.035] ${i >= 4 ? "hidden lg:block" : ""} ${i === 0 ? "border-l-0" : ""}`}
            />
          ))}
        </div>
      </div>

      <div className="container-x grid flex-1 items-center gap-12 py-10 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
        <div className="lg:col-span-7">
          <motion.p {...fade(0.1)} className="eyebrow flex items-center gap-3 text-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping [animation-duration:2.4s]" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {person.location}
          </motion.p>

          <h1 id="hero-titel" className="display mt-7 text-[4.1rem] leading-[0.9] sm:text-[6.5rem] lg:text-[7.4rem] xl:text-[8.6rem]">
            <Line delay={0.15}>Krishan</Line>
            <Line delay={0.28}>
              <span className="italic text-accent">Ramdin</span>
            </Line>
          </h1>

          <motion.ul
            {...fade(0.55)}
            aria-label="Positionering"
            className="mt-8 flex flex-col gap-y-2 text-[0.8rem] sm:flex-row sm:flex-wrap sm:gap-x-4 font-medium uppercase tracking-[0.16em] text-fg/90 sm:text-[0.82rem]"
          >
            {person.positioning.map((p, i) => (
              <li key={p} className="flex items-center gap-4">
                {i > 0 ? <span aria-hidden className="hidden h-3 w-px bg-white/25 sm:block" /> : null}
                <span aria-hidden className="size-1 rounded-full bg-accent sm:hidden" />
                {p}
              </li>
            ))}
          </motion.ul>

          <motion.p {...fade(0.7)} className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
            {person.intro}
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#ervaring" className="btn btn-primary group">
              Bekijk mijn ervaring
              <ArrowDown className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" aria-hidden />
            </a>
            <a href={pdfOptions.publicPath} download={pdfOptions.fileName} className="btn btn-ghost">
              <ArrowDownToLine className="size-4" aria-hidden />
              Download mijn CV
              <span className="text-xs text-subtle">PDF</span>
            </a>
          </motion.div>
        </div>

        <motion.div
          className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:mr-0 lg:max-w-none"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.3, ease }}
        >
          <Portrait />
        </motion.div>
      </div>

      <motion.div
        {...fade(1.05)}
        className="container-x pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        <dl className="grid border-t border-white/[0.08] sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label} className="py-5 sm:pr-6">
            <dt className="eyebrow text-[0.66rem] text-subtle">{f.label}</dt>
            <dd className="mt-1.5 text-[0.92rem] text-fg/90">{f.value}</dd>
          </div>
        ))}
        </dl>
      </motion.div>
    </section>
  );
}
