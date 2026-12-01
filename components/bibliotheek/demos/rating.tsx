"use client";

import * as React from "react";

import { Rating } from "@/components/bibliotheek/rating";

const LABELS = ["", "Slecht", "Matig", "Goed", "Heel goed", "Uitstekend"];

export default function RatingDemo() {
  const [score, setScore] = React.useState(4);
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-7 text-center dark:border-white/10 dark:bg-neutral-950">
        <p className="text-sm font-semibold text-neutral-950 dark:text-white">Hoe was je ervaring?</p>
        <Rating className="mt-5 justify-center" value={score} onChange={setScore} size={34} />
        <p className="mt-3 text-sm text-neutral-500 dark:text-white/55">{LABELS[score]}</p>
        <div className="mt-6 flex items-center justify-center gap-2 border-t border-neutral-200 pt-5 text-xs text-neutral-500 dark:border-white/10 dark:text-white/50">
          <Rating readOnly defaultValue={5} size={14} />
          4,8 gemiddeld
        </div>
      </div>
    </div>
  );
}
