import { Skeleton, SkeletonText } from "@/components/bibliotheek/skeleton";

export default function SkeletonDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8" aria-busy="true" aria-label="Laden">
      <div className="w-64 rounded-3xl border border-neutral-200 bg-white p-4 dark:border-white/10 dark:bg-neutral-950">
        <Skeleton className="h-36 w-full rounded-2xl" />
        <Skeleton className="mt-4 h-4 w-2/3" />
        <SkeletonText className="mt-3" lines={3} />
      </div>
      <div className="hidden w-64 space-y-4 rounded-3xl border border-neutral-200 bg-white p-4 sm:block dark:border-white/10 dark:bg-neutral-950">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-3 w-4/5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
