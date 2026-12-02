import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Article Card
 *
 * Een blogkaart: beeld dat bij hover langzaam inzoomt, een categorie,
 * datum en leestijd, een titel met een lijn die eronder groeit en de
 * auteur onderaan. De hele kaart is één link. Puur CSS.
 */

export interface ArticleCardProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  title: string;
  excerpt?: string;
  category?: string;
  date?: string;
  readingTime?: string;
  author?: string;
  /** Beeld (url); zonder beeld een verloop. */
  image?: string;
  gradient?: string;
}

export function ArticleCard({ title, excerpt, category, date, readingTime, author, image, gradient = "linear-gradient(135deg,#6366f1,#ec4899)", className, ...props }: ArticleCardProps) {
  return (
    <a
      className={cn(
        "group flex w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/[0.06] dark:border-white/10 dark:bg-neutral-950 dark:hover:shadow-black/40",
        className,
      )}
      {...props}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <div className="size-full transition-transform duration-700 ease-out group-hover:scale-105" style={image ? undefined : { background: gradient }}>
          {image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={image} alt="" className="size-full object-cover" />
          )}
        </div>
        {category && <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-neutral-900 backdrop-blur">{category}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {(date || readingTime) && (
          <p className="text-xs text-neutral-500 dark:text-white/45">
            {date}
            {date && readingTime && " · "}
            {readingTime}
          </p>
        )}
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-neutral-950 dark:text-white">
          <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1.5px]">{title}</span>
        </h3>
        {excerpt && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{excerpt}</p>}
        {author && (
          <div className="mt-auto flex items-center justify-between pt-5 text-sm">
            <span className="text-neutral-700 dark:text-white/70">{author}</span>
            <svg viewBox="0 0 24 24" className="size-5 text-neutral-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-neutral-950 dark:text-white/40 dark:group-hover:text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </div>
        )}
      </div>
    </a>
  );
}
