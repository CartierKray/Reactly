"use client";

import * as React from "react";

import { Pagination } from "@/components/bibliotheek/pagination";

export default function PaginationDemo() {
  const [pagina, setPagina] = React.useState(6);
  return (
    <div className="flex size-full flex-col items-center justify-center gap-5 p-8">
      <p className="text-sm text-neutral-500 dark:text-white/50">
        Pagina <span className="font-medium tabular-nums text-neutral-950 dark:text-white">{pagina}</span> van 24
      </p>
      <Pagination total={24} page={pagina} onChange={setPagina} />
    </div>
  );
}
