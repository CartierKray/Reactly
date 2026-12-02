import { AnnouncementBar } from "@/components/bibliotheek/announcement-bar";

export default function AnnouncementBarDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <AnnouncementBar href="#actie" label="Actie">
          Tot 31 december 25% korting op elke nieuwe website
        </AnnouncementBar>
        <div className="flex items-center justify-between px-6 py-4">
          <span className="text-lg font-bold italic text-neutral-950 dark:text-white">Reactly</span>
          <span className="flex gap-5 text-sm text-neutral-500 dark:text-white/50">
            <span>Diensten</span>
            <span>Prijzen</span>
            <span>Contact</span>
          </span>
        </div>
        <div className="h-40 bg-neutral-50 dark:bg-white/[0.03]" />
      </div>
    </div>
  );
}
