import { HeroSplit } from "@/components/bibliotheek/hero-split";

export default function HeroSplitDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <HeroSplit
        className="max-w-5xl"
        badge="Nu 3 plekken vrij in januari"
        title={
          <>
            Websites die
            <br />
            klanten opleveren
          </>
        }
        text="Strategie, ontwerp en techniek in één team. Live in drie weken, voor een vaste prijs."
        primary={{ label: "Start je aanvraag", href: "#offerte" }}
        secondary={{ label: "Bekijk cases", href: "#cases" }}
        stats={[
          { value: "120+", label: "websites live" },
          { value: "4,9/5", label: "klantscore" },
          { value: "3 wkn", label: "gemiddeld tot live" },
        ]}
        visual={
          <div className="aspect-[4/3] bg-[radial-gradient(circle_at_30%_25%,#a5b4fc,transparent_55%),radial-gradient(circle_at_80%_80%,#f9a8d4,transparent_55%),#eef2ff] p-6 dark:bg-[radial-gradient(circle_at_30%_25%,#4338ca,transparent_55%),radial-gradient(circle_at_80%_80%,#be185d,transparent_55%),#0b0b14]">
            <div className="h-full rounded-2xl bg-white/70 p-4 shadow-lg backdrop-blur dark:bg-neutral-900/70">
              <div className="h-3 w-24 rounded-full bg-neutral-300 dark:bg-white/20" />
              <div className="mt-4 h-6 w-3/4 rounded-full bg-neutral-900 dark:bg-white" />
              <div className="mt-2 h-6 w-1/2 rounded-full bg-neutral-900 dark:bg-white" />
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="h-20 rounded-xl bg-indigo-200 dark:bg-indigo-500/40" />
                <div className="h-20 rounded-xl bg-pink-200 dark:bg-pink-500/40" />
                <div className="h-20 rounded-xl bg-amber-200 dark:bg-amber-500/40" />
              </div>
            </div>
          </div>
        }
        floating={
          <p className="text-sm">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">+64%</span>
            <span className="text-neutral-600 dark:text-white/60"> aanvragen</span>
          </p>
        }
      />
    </div>
  );
}
