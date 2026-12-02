import { ScrollZoom } from "@/components/bibliotheek/scroll-zoom";

export default function ScrollZoomDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="grid h-40 place-items-center px-6 text-center">
          <p className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">Scroll om in te zoomen</p>
        </div>
        <ScrollZoom>
          <div className="relative grid size-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#818cf8,transparent_55%),radial-gradient(circle_at_75%_70%,#f472b6,transparent_50%),#0b0b12]">
            <span className="grid size-16 place-items-center rounded-full bg-white/15 backdrop-blur">
              <svg viewBox="0 0 24 24" className="ml-1 size-7 text-white" fill="currentColor" aria-hidden>
                <path d="M7 4.5v15l13-7.5z" />
              </svg>
            </span>
            <p className="absolute bottom-6 left-6 text-lg font-semibold text-white">Bekijk de showreel</p>
          </div>
        </ScrollZoom>
        <div className="grid h-40 place-items-center text-sm text-neutral-500 dark:text-white/50">Einde</div>
      </div>
    </div>
  );
}
