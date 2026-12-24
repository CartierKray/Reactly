"use client";

/**
 * components/site/Navbar.tsx
 *
 * De navigatie, naar het voorbeeld van BeterLease (khan.nl):
 *  - op de homepage in licht thema transparant over de video (wit, met een
 *    donker verloop erachter); in donker thema, op de overige pagina's en na
 *    scrollen altijd de donkere/glazen balk;
 *  - kleine hoofdletters met een lijntje bij hover en op de huidige pagina;
 *  - schuift weg bij omlaag scrollen en komt terug bij omhoog scrollen;
 *  - "Componenten" opent een megamenu met de categorieën, de nieuwste
 *    componenten en een tegel voor All Access;
 *  - desktop: geen hamburger (alle links staan in de balk); telefoon en
 *    tablet: link-icoontje (contact en delen), inloggen en het premium menu.
 *
 * De nieuwste componenten en het aantal komen als props van de server: zo
 * hoeft de hele lijst (lib/bibliotheek.ts) niet mee naar elke pagina.
 */

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronDown, CircleUserRound, Menu } from "lucide-react";

import { AllAccessMerk } from "./Brand";
import { IconTile } from "./Button";
import ContactShare from "./ContactShare";
import { RubikCube } from "./RubikCube";
import { ThemeToggle } from "./ThemeToggle";
import { CATEGORIEEN } from "@/lib/bibliotheek-categorieen";
import { NAV_LINKS } from "@/lib/content";
import { BUREAU } from "@/lib/site";
import { cn } from "@/lib/utils";

// Het mobiele menu (met Radix Dialog) laadt pas bij de eerste keer openen.
const MobileMenu = dynamic(() => import("./MobileMenu"), { ssr: false });

export default function Navbar({ nieuw, aantal }: { nieuw: { slug: string; titel: string; toon: string }[]; aantal: number }) {
  const pathname = usePathname() ?? "/";
  const overlay = pathname === "/";

  const [scrolled, setScrolled] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [menuGeladen, setMenuGeladen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [arrowX, setArrowX] = React.useState(0);

  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const closeTimer = React.useRef<number | null>(null);
  const openedAt = React.useRef(0);
  const pointer = React.useRef("mouse");

  /* Scrollen: balk licht na 24px, wegschuiven bij omlaag, terug bij omhoog. */
  React.useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        if (y < 160) setHidden(false);
        else if (y > last + 4) setHidden(true);
        else if (y < last - 4) setHidden(false);
        last = y;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Na navigatie: menu's dicht. */
  React.useEffect(() => {
    setMegaOpen(false);
  }, [pathname]);

  const cancelClose = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 180);
  };
  const openMega = () => {
    cancelClose();
    if (!megaOpen) openedAt.current = Date.now();
    setMegaOpen(true);
  };

  /* Pijltje van het paneel precies onder "Componenten". */
  React.useLayoutEffect(() => {
    if (!megaOpen) return;
    const t = triggerRef.current?.getBoundingClientRect();
    const p = panelRef.current?.getBoundingClientRect();
    if (t && p) setArrowX(Math.round(t.left + t.width / 2 - p.left));
  }, [megaOpen]);

  /* Escape, klik ernaast en scrollen sluiten het megamenu. */
  React.useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (panelRef.current?.contains(t) || triggerRef.current?.contains(t)) return;
      setMegaOpen(false);
    };
    const onScroll = () => setMegaOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, [megaOpen]);

  React.useEffect(() => () => cancelClose(), []);

  const solid = scrolled || !overlay || megaOpen;
  const shift = hidden && !megaOpen && !menuOpen ? "-100%" : "0px";

  const isActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const bibliotheekActief = pathname.startsWith("/componenten") && !NAV_LINKS.some((l) => isActive(l.href));

  const linkBase =
    "group/link relative flex h-16 items-center text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-md xl:text-[10.5px]";
  const linkColor = (active: boolean) =>
    solid
      ? active
        ? "text-ink"
        : "text-ink/65 hover:text-ink"
      : active
        ? "text-white"
        : "text-white/80 hover:text-white";
  const underline = (active: boolean) =>
    cn(
      "absolute -bottom-1.5 left-0 h-[2px] rounded-full bg-current transition-all duration-300 ease-premium",
      active ? "w-full" : "w-0 group-hover/link:w-full",
    );
  const iconBtn = solid
    ? "text-ink/75 hover:bg-ink/[0.06] hover:text-ink"
    : "text-white/85 hover:bg-white/10 hover:text-white";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-4 focus-visible:top-4 focus-visible:z-[300] focus-visible:rounded-full focus-visible:bg-brand focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-medium focus-visible:text-white"
      >
        Naar de inhoud
      </a>

      <header
        className="fixed inset-x-0 top-0 z-[100] transition-transform duration-500 ease-premium will-change-transform"
        style={{ transform: `translateY(${shift})` }}
      >
        <div
          className={cn(
            "relative transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500",
            solid
              ? "border-b border-line/70 bg-page/80 text-ink shadow-[0_8px_30px_-20px_rgba(0,0,0,0.35)] backdrop-blur-xl backdrop-saturate-150"
              : // In donker thema ook bovenaan de dichte, donkere balk (zoals na scrollen).
                // `bg-origin-border bg-no-repeat`: zonder dit herhaalde het verloop zich in
                // de (transparante) onderrand, wat in licht thema een zwarte lijn gaf.
                "border-b border-transparent bg-gradient-to-b bg-origin-border bg-no-repeat from-black/55 via-black/20 to-transparent text-white dark:border-line/70 dark:bg-page/80 dark:bg-none dark:shadow-[0_8px_30px_-20px_rgba(0,0,0,0.35)] dark:backdrop-blur-xl dark:backdrop-saturate-150",
          )}
        >
          <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
            <Link
              href="/"
              aria-label="Reactly All Access, naar de startpagina"
              className="flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <AllAccessMerk />
            </Link>

            {/* Desktop */}
            <nav aria-label="Hoofdmenu" className={cn("hidden lg:block", !solid && "[text-shadow:0_1px_12px_rgba(0,0,0,0.35)]")}>
              <ul className="flex items-center gap-6 whitespace-nowrap xl:gap-8">
                <li>
                  <button
                    ref={triggerRef}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls="mega-componenten"
                    onMouseEnter={openMega}
                    onMouseLeave={scheduleClose}
                    onPointerDown={(e) => (pointer.current = e.pointerType)}
                    onClick={(e) => {
                      const keyboard = e.detail === 0;
                      if (!megaOpen) return openMega();
                      if (!keyboard && pointer.current === "mouse") return;
                      if (Date.now() - openedAt.current > 350) setMegaOpen(false);
                    }}
                    className={cn(linkBase, "gap-1.5", linkColor(megaOpen || bibliotheekActief))}
                  >
                    <span className="relative">
                      Componenten
                      <span aria-hidden className={underline(megaOpen || bibliotheekActief)} />
                    </span>
                    <ChevronDown
                      className={cn("h-3.5 w-3.5 transition-transform duration-300", megaOpen && "rotate-180")}
                      aria-hidden
                    />
                  </button>
                </li>
                {NAV_LINKS.map((l) => (
                  <li key={l.href} className={l.wide ? "hidden xl:block" : undefined}>
                    <Link
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={cn(linkBase, linkColor(isActive(l.href)))}
                    >
                      <span className="relative">
                        {l.label}
                        <span aria-hidden className={underline(isActive(l.href))} />
                      </span>
                    </Link>
                  </li>
                ))}
                <li className="hidden xl:block">
                  <a href={BUREAU.home} className={cn(linkBase, "gap-1", linkColor(false))}>
                    <span className="relative">
                      Website laten maken
                      <span aria-hidden className={underline(false)} />
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-60" aria-hidden />
                  </a>
                </li>
              </ul>
            </nav>

            {/* Rechts. Desktop: thema, inloggen en lid worden (geen hamburger: alle
                links staan al in de balk). Telefoon en tablet: het link-icoontje met
                onze gegevens en delen, inloggen en het menu. */}
            <div className="flex items-center gap-1">
              <span className="hidden lg:contents">
                <ThemeToggle className={iconBtn} />
              </span>
              <span className="lg:hidden">
                <ContactShare className={iconBtn} />
              </span>
              <Link
                href="/account"
                aria-label="Inloggen bij Mijn Reactly"
                title="Inloggen"
                className={cn(
                  "grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  iconBtn,
                )}
              >
                <CircleUserRound className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
              </Link>
              <Link href="/componenten/all-access" className="btn btn-primary btn-sm ml-1.5 hidden sm:inline-flex">
                Word lid
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuGeladen(true);
                  setMenuOpen(true);
                }}
                onPointerEnter={() => setMenuGeladen(true)}
                aria-label="Menu openen"
                aria-haspopup="dialog"
                className={cn(
                  "ml-0.5 grid h-10 w-10 place-items-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden",
                  iconBtn,
                )}
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>

          {/* Megamenu "Componenten" */}
          <div
            ref={panelRef}
            id="mega-componenten"
            role="region"
            aria-label="Componenten"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className={cn(
              "absolute left-1/2 top-[calc(100%+12px)] hidden w-[min(1060px,calc(100vw-2rem))] -translate-x-1/2 text-ink lg:block",
              megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
            )}
            style={{
              transition: megaOpen
                ? "opacity .3s cubic-bezier(.16,1,.3,1), translate .3s cubic-bezier(.16,1,.3,1), visibility 0s"
                : "opacity .2s ease, translate .2s ease, visibility 0s linear .2s",
            }}
          >
            {/* Brug over de ruimte tussen balk en paneel. */}
            <span aria-hidden className="absolute inset-x-0 -top-4 h-4" />
            <span
              aria-hidden
              className="absolute -top-1.5 block h-3 w-3 rotate-45 border-l border-t border-line bg-surface-elevated"
              style={{ left: arrowX, marginLeft: -6 }}
            />
            <div className="grid grid-cols-[1fr_300px] gap-3 rounded-2xl border border-line bg-surface-elevated p-3 shadow-dialog">
              <div className="p-2">
                <p className="px-2.5 pt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
                  In de bibliotheek
                </p>
                {/* Gewone links (geen next/link): het overzicht leest de categorie uit het adres bij het laden. */}
                <ul className="mt-2 grid grid-cols-2 gap-0.5">
                  {CATEGORIEEN.map((c) => (
                    <li key={c.slug}>
                      <a
                        href={`/componenten?categorie=${c.slug}`}
                        className="group flex items-center gap-3.5 rounded-xl p-2.5 transition-colors duration-200 hover:bg-surface-sunken"
                      >
                        <IconTile icon={c.icon} className="h-10 w-10" />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold text-ink transition-colors group-hover:text-brand-fg">{c.titel}</span>
                          <span className="block text-[11.5px] leading-snug text-ink-muted">{c.uitleg}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex items-center justify-between border-t border-line px-2.5 pt-3 text-[12px]">
                  <Link href="/componenten" className="group inline-flex items-center gap-1.5 font-semibold text-ink hover:text-brand-fg">
                    Alle {aantal} componenten
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                  <span className="text-ink-subtle">React en Tailwind CSS v4</span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="rounded-xl bg-surface-sunken p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Net toegevoegd</p>
                  <ul className="mt-2.5 space-y-0.5">
                    {nieuw.map((o) => (
                      <li key={o.slug}>
                        <Link
                          href={`/componenten/${o.slug}`}
                          className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-surface hover:text-brand-fg"
                        >
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: `rgb(${o.toon})`, boxShadow: `0 0 10px rgb(${o.toon} / 0.8)` }} />
                          {o.titel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/componenten/all-access"
                  className="deep group relative flex min-h-[150px] flex-1 overflow-hidden rounded-xl bg-page p-5 text-white"
                >
                  <div aria-hidden className="absolute -right-10 -top-10 h-48 w-48 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
                  <div aria-hidden className="absolute -bottom-16 -left-10 h-40 w-40 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
                  <RubikCube size={38} className="absolute right-1 top-1 opacity-90" />
                  <div className="relative mt-auto pr-16">
                    <p className="text-[14px] font-semibold">Reactly All Access</p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-white/65">
                      De broncode van alles, ook van wat er nog bij komt.
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
                      Bekijk het abonnement
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {menuGeladen && <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} />}
    </>
  );
}
