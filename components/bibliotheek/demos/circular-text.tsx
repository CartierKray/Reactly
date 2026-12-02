import { CircularText } from "@/components/bibliotheek/circular-text";

export default function CircularTextDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-12 p-8">
      <CircularText text="Scroll · Ontdek meer · Scroll · Ontdek meer ·" className="text-neutral-900 dark:text-white">
        <span className="grid size-16 place-items-center rounded-full bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </span>
      </CircularText>
      <CircularText text="Reactly · Webdesign · SEO · Ads ·" size={140} duration={14} reverse className="text-indigo-600 dark:text-indigo-300">
        <span className="text-3xl font-bold italic text-neutral-950 dark:text-white">R</span>
      </CircularText>
    </div>
  );
}
