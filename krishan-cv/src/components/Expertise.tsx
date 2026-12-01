import { BriefcaseBusiness, Code2, Sparkles } from "lucide-react";

import { additionalTools, skills, type SkillGroup } from "@/data/cv";

import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<SkillGroup["id"], typeof Code2> = {
  tech: Code2,
  ai: Sparkles,
  business: BriefcaseBusiness,
};

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-titel" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="Expertise"
          id="expertise-titel"
          title={
            <>
              Van code tot <span className="italic text-accent">closing</span>.
            </>
          }
          lead="Drie disciplines die elkaar versterken: ik bouw de oplossing, zet AI in waar het waarde toevoegt en weet hoe je klanten en partners meeneemt."
        />

        <div className="mt-16 border-t border-white/[0.08] lg:mt-20">
          {skills.map((group, gi) => {
            const Icon = icons[group.id];
            return (
              <Reveal
                key={group.id}
                className="grid gap-8 border-b border-white/[0.08] py-10 sm:py-12 lg:grid-cols-12 lg:gap-12"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-full border border-white/12 text-accent">
                      <Icon className="size-[1.15rem]" aria-hidden strokeWidth={1.6} />
                    </span>
                    <span className="eyebrow text-subtle">{String(gi + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="display mt-6 text-[2.4rem] sm:text-[2.8rem]">{group.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{group.lead}</p>
                </div>
                <ul className="grid content-start gap-x-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="group flex items-center gap-3 border-b border-white/[0.06] py-3.5 text-[1rem] text-fg/90 transition-colors duration-300 hover:text-fg"
                    >
                      <span
                        aria-hidden
                        className="size-1.5 shrink-0 rounded-full bg-white/25 transition-colors duration-300 group-hover:bg-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col gap-3 text-[0.92rem] sm:flex-row sm:items-baseline sm:gap-6">
          <p className="eyebrow shrink-0 text-subtle">Ook ervaring met</p>
          <p className="text-muted">{additionalTools.join("  ·  ")}</p>
        </Reveal>
      </div>
    </section>
  );
}
