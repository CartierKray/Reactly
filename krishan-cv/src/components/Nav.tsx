"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { pdfOptions, person } from "@/data/cv";
import { cn } from "@/lib/cn";
import { NAV } from "@/lib/site";

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-9 place-items-center rounded-full border border-white/15 font-serif text-[1.05rem] italic leading-none",
        className,
      )}
    >
      {person.initials}
    </span>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Actieve sectie in de navigatie markeren.
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Menu: scroll vergrendelen en sluiten met Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-white/[0.07] bg-ink/95 backdrop-blur-md supports-[backdrop-filter]:bg-ink/88"
          : "border-b border-transparent",
      )}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      <nav aria-label="Hoofdnavigatie" className="container-x flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Monogram />
          <span className="text-[0.95rem] font-medium tracking-tight">{person.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 text-[0.84rem] transition-colors duration-300",
                  active === item.id ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={pdfOptions.publicPath}
            download={pdfOptions.fileName}
            className="btn btn-ghost hidden min-h-10 px-4 text-[0.82rem] sm:inline-flex"
          >
            <ArrowDownToLine className="size-4" aria-hidden />
            Download CV
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobiel-menu"
            aria-label={open ? "Menu sluiten" : "Menu openen"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>
    </header>

      {/* Buiten de header: backdrop-filter zou anders het containing block van dit vaste paneel worden. */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobiel-menu"
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 bottom-0 top-[calc(var(--nav-h)+env(safe-area-inset-top))] z-40 overflow-y-auto bg-ink lg:hidden"
          >
            <div className="container-x flex min-h-full flex-col justify-between pb-[max(2rem,env(safe-area-inset-bottom))] pt-6">
              <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, duration: 0.5 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className="display text-[2.1rem]">{item.label}</span>
                      <span className="text-xs tabular-nums text-subtle">{String(i + 1).padStart(2, "0")}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3">
                <a href={pdfOptions.publicPath} download={pdfOptions.fileName} className="btn btn-primary w-full">
                  <ArrowDownToLine className="size-4" aria-hidden />
                  Download mijn CV
                </a>
                <a href={`mailto:${person.email}`} className="btn btn-ghost w-full">
                  Stuur een e-mail
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
