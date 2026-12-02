import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Blog Section
 *
 * Een blogblok voor de homepage: kop met een link naar alle artikelen, één
 * uitgelicht artikel groot en twee kleinere ernaast. Beelden zoomen in bij
 * hover; zonder beeld een verloop. Puur CSS.
 */

export interface BlogPost {
  title: string;
  excerpt?: string;
  category?: string;
  date?: string;
  href: string;
  image?: string;
  gradient?: string;
}

export interface BlogSectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  allHref?: string;
  /** Het eerste artikel wordt uitgelicht. */
  posts: BlogPost[];
}

function Beeld({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl", className)}>
      <div className="size-full transition-transform duration-700 ease-out group-hover:scale-105" style={post.image ? undefined : { background: post.gradient ?? "linear-gradient(135deg,#6366f1,#ec4899)" }}>
        {post.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.image} alt="" className="size-full object-cover" />
        )}
      </div>
    </div>
  );
}

function Meta({ post }: { post: BlogPost }) {
  return (
    <p className="text-xs text-neutral-500 dark:text-white/45">
      {post.category && <span className="font-semibold text-neutral-900 dark:text-white">{post.category}</span>}
      {post.category && post.date && " · "}
      {post.date}
    </p>
  );
}

export function BlogSection({ title = "Laatste inzichten", allHref, posts, className, ...props }: BlogSectionProps) {
  const [uitgelicht, ...rest] = posts;
  if (!uitgelicht) return null;
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="flex items-end justify-between gap-6">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
        {allHref && (
          <a href={allHref} className="group/alle inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-neutral-950 dark:text-white/70 dark:hover:text-white">
            Alle artikelen
            <svg viewBox="0 0 24 24" className="size-4 transition-transform group-hover/alle:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        )}
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <a href={uitgelicht.href} className="group block">
          <Beeld post={uitgelicht} className="aspect-[16/10]" />
          <div className="mt-4">
            <Meta post={uitgelicht} />
            <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-neutral-950 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 dark:text-white">{uitgelicht.title}</h3>
            {uitgelicht.excerpt && <p className="mt-2 leading-relaxed text-neutral-600 dark:text-white/60">{uitgelicht.excerpt}</p>}
          </div>
        </a>
        <div className="grid content-start gap-6">
          {rest.slice(0, 3).map((p) => (
            <a key={p.href} href={p.href} className="group grid grid-cols-[8.5rem_1fr] items-center gap-4">
              <Beeld post={p} className="aspect-square" />
              <div>
                <Meta post={p} />
                <h3 className="mt-1.5 font-semibold leading-snug tracking-tight text-neutral-950 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 dark:text-white">{p.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
