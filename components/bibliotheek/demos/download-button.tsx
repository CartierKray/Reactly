import { DownloadButton } from "@/components/bibliotheek/download-button";

export default function DownloadButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-neutral-950">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-red-500/10 text-xs font-bold text-red-600 dark:text-red-400">PDF</span>
          <div>
            <p className="text-sm font-semibold text-neutral-950 dark:text-white">Websitescan bakkerijbos.nl</p>
            <p className="text-xs text-neutral-500 dark:text-white/50">2,4 MB · 12 pagina&apos;s</p>
          </div>
        </div>
        <DownloadButton className="mt-5 w-full" label="Download rapport" />
      </div>
    </div>
  );
}
