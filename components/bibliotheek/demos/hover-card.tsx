import { HoverCard } from "@/components/bibliotheek/hover-card";

export default function HoverCardDemo() {
  return (
    <div className="flex size-full items-start justify-center p-8 pt-20">
      <p className="max-w-md text-center text-lg leading-relaxed text-neutral-600 dark:text-white/60">
        Het nieuwe ontwerp is gemaakt door{" "}
        <HoverCard
          content={
            <span className="block">
              <span className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-rose-500 text-sm font-semibold text-white">SV</span>
                <span>
                  <span className="block font-semibold text-neutral-950 dark:text-white">Sanne de Vries</span>
                  <span className="block text-xs">Design lead bij Reactly</span>
                </span>
              </span>
              <span className="mt-3 block leading-relaxed">Maakt van merken interfaces die je wilt aanraken. Werkte aan 80+ websites.</span>
              <span className="mt-3 flex gap-4 text-xs">
                <span>
                  <b className="font-semibold text-neutral-950 dark:text-white">80+</b> projecten
                </span>
                <span>
                  <b className="font-semibold text-neutral-950 dark:text-white">9</b> jaar ervaring
                </span>
              </span>
            </span>
          }
        >
          <a href="#sanne" className="font-semibold text-neutral-950 underline decoration-neutral-300 underline-offset-4 dark:text-white dark:decoration-white/30">
            Sanne de Vries
          </a>
        </HoverCard>
        , samen met het hele team.
      </p>
    </div>
  );
}
