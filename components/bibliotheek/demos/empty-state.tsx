import { Inbox } from "lucide-react";

import { EmptyState } from "@/components/bibliotheek/empty-state";

export default function EmptyStateDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <EmptyState
        icon={<Inbox />}
        title="Nog geen aanvragen"
        text="Zodra iemand je formulier invult, zie je de aanvraag hier. Deel je site om te beginnen."
        actions={
          <>
            <button className="h-10 rounded-xl bg-neutral-950 px-4 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">Deel je site</button>
            <button className="h-10 rounded-xl border border-neutral-200 px-4 text-sm font-medium text-neutral-800 dark:border-white/15 dark:text-white/80">Bekijk uitleg</button>
          </>
        }
      />
    </div>
  );
}
