"use client";

/**
 * components/site/bibliotheek/Zijbalk.tsx
 *
 * De navigatie van de bibliotheek: zoeken, "Aan de slag" en alle componenten
 * per categorie, met een slotje bij All Access en een label bij nieuwe. Op
 * laptop en desktop een vaste kolom links; kleiner een knop die een lade
 * opent (MobielMenu).
 */

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { LayoutGrid, Lock, Menu, Search, Sparkles, Terminal, X, type LucideIcon } from "lucide-react";

import { PER_CATEGORIE } from "@/lib/bibliotheek";
import { cn } from "@/lib/utils";

import { useLid } from "./useLid";

function Groep({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <div className="mt-7 first:mt-0">
      <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">{titel}</p>
      <ul className="mt-2 space-y-px">{children}</ul>
    </div>
  );
}

function NavLink({
  href,
  actief,
  icon: Icon,
  toon,
  slot,
  nieuw,
  extra,
  onKies,
  children,
}: {
  href: string;
  actief: boolean;
  icon?: LucideIcon;
  toon?: string;
  slot?: boolean;
  nieuw?: boolean;
  extra?: React.ReactNode;
  onKies?: () => void;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        onClick={onKies}
        aria-current={actief ? "page" : undefined}
        style={toon ? { ["--tone" as string]: toon } : undefined}
        className={cn(
          "group/nav relative flex items-center gap-2.5 rounded-xl px-3 py-[7px] text-[13px] transition-colors duration-200",
          actief ? "bg-surface-sunken font-medium text-ink" : "text-ink-muted hover:bg-surface-sunken/70 hover:text-ink",
        )}
      >
        {actief && <span aria-hidden className="absolute -left-px top-1/2 h-4 w-[3px] -translate-y-1/2 rounded-full bg-[rgb(var(--tone,var(--glow-rgb)))]" />}
        {Icon ? (
          <Icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden />
        ) : (
          <span
            aria-hidden
            className={cn(
              "h-1.5 w-1.5 shrink-0 rounded-full bg-[rgb(var(--tone))] transition-[box-shadow,opacity] duration-300",
              actief ? "opacity-100 shadow-[0_0_10px_rgb(var(--tone)/0.9)]" : "opacity-55 group-hover/nav:opacity-100",
            )}
          />
        )}
        <span className="min-w-0 flex-1 truncate">{children}</span>
        {nieuw && (
          <span className="rounded-full bg-[rgb(var(--tone)/0.14)] px-1.5 py-px text-[9px] font-semibold uppercase tracking-[0.1em] text-[color:color-mix(in_srgb,rgb(var(--tone))_75%,black)] dark:text-[rgb(var(--tone))]">
            Nieuw
          </span>
        )}
        {slot && <Lock className="h-3 w-3 shrink-0 text-ink-subtle" aria-label="All Access" />}
        {extra}
      </Link>
    </li>
  );
}

export function Navigatie({ onKies }: { onKies?: () => void }) {
  const pathname = usePathname() ?? "";
  const lid = useLid();
  const [zoek, setZoek] = React.useState("");
  const q = zoek.trim().toLowerCase();

  const groepen = PER_CATEGORIE.map((c) => ({
    ...c,
    onderdelen: c.onderdelen.filter((o) => !q || `${o.titel} ${o.kort} ${o.trefwoorden.join(" ")}`.toLowerCase().includes(q)),
  })).filter((c) => c.onderdelen.length > 0);

  return (
    <nav aria-label="Componenten">
      <label className="relative mb-7 block">
        <span className="sr-only">Zoek een component</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle" aria-hidden />
        <input
          type="search"
          value={zoek}
          onChange={(e) => setZoek(e.target.value)}
          placeholder="Zoek een component"
          className="w-full rounded-xl border border-line bg-surface py-2.5 pl-9 pr-3 text-[12.5px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-subtle focus:border-line-strong focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]"
        />
      </label>

      {!q && (
        <Groep titel="Aan de slag">
          <NavLink href="/componenten" actief={pathname === "/componenten"} icon={LayoutGrid} onKies={onKies}>
            Overzicht
          </NavLink>
          <NavLink href="/componenten/installatie" actief={pathname === "/componenten/installatie"} icon={Terminal} onKies={onKies}>
            Installatie
          </NavLink>
          <NavLink
            href="/componenten/all-access"
            actief={pathname === "/componenten/all-access"}
            icon={Sparkles}
            onKies={onKies}
            extra={
              lid ? (
                <span className="rounded-full bg-emerald-500/12 px-1.5 py-px text-[9px] font-semibold uppercase tracking-[0.1em] text-emerald-700 dark:text-emerald-400">Lid</span>
              ) : null
            }
          >
            All Access
          </NavLink>
        </Groep>
      )}

      {groepen.map((g) => (
        <Groep key={g.slug} titel={g.titel}>
          {g.onderdelen.map((o) => (
            <NavLink
              key={o.slug}
              href={`/componenten/${o.slug}`}
              actief={pathname === `/componenten/${o.slug}`}
              toon={o.toon}
              slot={o.toegang === "all-access"}
              nieuw={o.nieuw}
              onKies={onKies}
            >
              {o.titel}
            </NavLink>
          ))}
        </Groep>
      ))}

      {q && groepen.length === 0 && <p className="px-3 text-[12.5px] text-ink-muted">Geen component gevonden voor &ldquo;{zoek}&rdquo;.</p>}
    </nav>
  );
}

/** De vaste kolom links, vanaf laptop. */
export function Zijbalk() {
  return (
    <aside className="sticky top-[var(--nav-h)] hidden h-[calc(100dvh-var(--nav-h))] overflow-y-auto overscroll-contain border-r border-line py-8 pl-5 pr-4 [scrollbar-width:thin] lg:block">
      <Navigatie />
    </aside>
  );
}

/** Telefoon en tablet: een knop die de navigatie als lade opent. */
export function MobielMenu({ huidig }: { huidig?: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="mb-6 inline-flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-left text-[13px] font-medium text-ink shadow-card lg:hidden"
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Menu className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden />
            <span className="truncate">{huidig ?? "Alle componenten"}</span>
          </span>
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">Menu</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[80] bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-[90] flex w-[min(88vw,340px)] flex-col border-r border-line bg-page shadow-dialog data-[state=open]:animate-in data-[state=open]:slide-in-from-left data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left">
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <Dialog.Title className="text-[14px] font-semibold text-ink">Componenten</Dialog.Title>
            <Dialog.Close className="grid h-9 w-9 place-items-center rounded-full text-ink-muted hover:bg-surface-sunken hover:text-ink" aria-label="Sluit menu">
              <X className="h-4 w-4" aria-hidden />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">Zoek en kies een component uit de bibliotheek.</Dialog.Description>
          <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-6">
            <Navigatie onKies={() => setOpen(false)} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
