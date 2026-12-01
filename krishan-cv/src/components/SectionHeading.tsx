import { cn } from "@/lib/cn";

import { Reveal } from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  tone?: "dark" | "paper";
  id?: string;
  className?: string;
};

/** Eén kopstijl voor alle secties: nummer, label, serif-titel en optionele intro. */
export function SectionHeading({ index, eyebrow, title, lead, tone = "dark", id, className }: Props) {
  const paper = tone === "paper";
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-12", className)}>
      <Reveal className="lg:col-span-4">
        <p className={cn("eyebrow flex items-center gap-3", paper ? "text-ink-muted" : "text-muted")}>
          <span className={paper ? "text-accent-deep" : "text-accent"}>{index}</span>
          <span aria-hidden className={cn("h-px w-8", paper ? "bg-ink-fg/20" : "bg-white/20")} />
          {eyebrow}
        </p>
      </Reveal>
      <div className="lg:col-span-8">
        <Reveal delay={0.05}>
          <h2 id={id} className="display text-balance text-[2.6rem] sm:text-6xl lg:text-[4.5rem]">
            {title}
          </h2>
        </Reveal>
        {lead ? (
          <Reveal delay={0.1}>
            <p
              className={cn(
                "mt-6 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg",
                paper ? "text-ink-muted" : "text-muted",
              )}
            >
              {lead}
            </p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
