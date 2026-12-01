"use client";

/**
 * components/account/Shell.tsx
 *
 * Het kader van het ledendashboard (/account): een donkere zijbalk met de
 * onderdelen (op telefoon tabs bovenaan), rechtsboven thema en uitloggen.
 * Een beheerder ziet "Beheer" en houdt het gekozen lid (?lid=) vast bij het
 * wisselen van onderdeel.
 */

import * as React from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Blocks, CreditCard, ExternalLink, LayoutDashboard, Library, LogOut, MessagesSquare, ShieldCheck, Users } from "lucide-react";

import { AllAccessLockup } from "@/components/site/AllAccess";
import { RubikCube } from "@/components/site/RubikCube";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/account", label: "Overzicht", icon: LayoutDashboard },
  { href: "/account/componenten", label: "Componenten", icon: Blocks },
  { href: "/account/berichten", label: "Berichten", icon: MessagesSquare },
  { href: "/account/abonnement", label: "Abonnement", icon: CreditCard },
];

export default function AccountShell({
  children,
  beheerder,
  email,
  ongelezen = 0,
}: {
  children: React.ReactNode;
  beheerder: boolean;
  email: string | null;
  ongelezen?: number;
}) {
  const pathname = usePathname() ?? "/account";
  const params = useSearchParams();
  const lid = beheerder ? params?.get("lid") : null;
  const metLid = (href: string) => (lid ? `${href}?lid=${encodeURIComponent(lid)}` : href);
  const actief = (href: string) => (href === "/account" ? pathname === "/account" : pathname.startsWith(href));
  const [bezig, setBezig] = React.useState(false);

  const uitloggen = async () => {
    setBezig(true);
    await fetch("/api/all-access/uitloggen", { method: "POST" }).catch(() => undefined);
    window.location.assign(beheerder ? "/dashboard" : "/account");
  };

  const badge = (href: string) =>
    href === "/account/berichten" && ongelezen > 0 ? (
      <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">{ongelezen}</span>
    ) : null;

  return (
    <div className="min-h-[100dvh] bg-page text-ink lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="deep noise sticky top-0 hidden h-[100dvh] flex-col overflow-hidden border-r border-white/10 bg-page text-white lg:flex">
        <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 h-72 w-72 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
        <div className="relative flex items-start justify-between gap-2 px-5 pb-6 pt-6">
          <Link href="/account" aria-label="Naar je overzicht">
            <AllAccessLockup className="items-start text-[1.35rem]" />
          </Link>
          <span className="rounded-md border border-white/12 bg-white/[0.06] px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/60">
            {beheerder ? "Beheer" : "Lid"}
          </span>
        </div>

        <nav aria-label="Ledendashboard" className="relative space-y-0.5 px-3">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={metLid(href)}
              aria-current={actief(href) ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors",
                actief(href) ? "bg-white/[0.09] text-white" : "text-white/60 hover:bg-white/[0.05] hover:text-white",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
              {badge(href)}
            </Link>
          ))}
        </nav>

        <p className="relative mt-7 px-6 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/35">Snel naar</p>
        <nav aria-label="Snel naar" className="relative mt-2 space-y-0.5 px-3">
          <Link href="/componenten" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white">
            <Library className="h-4 w-4" aria-hidden />
            De bibliotheek
          </Link>
          {beheerder && (
            <>
              <Link href="/dashboard/leden" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white">
                <Users className="h-4 w-4" aria-hidden />
                Alle leden
              </Link>
              <Link href="/dashboard" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-white/60 transition-colors hover:bg-white/[0.05] hover:text-white">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                Intern dashboard
              </Link>
            </>
          )}
        </nav>

        <div className="relative mx-3 mb-3 mt-auto overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <RubikCube size={34} pose="tilt" shadow={false} className="absolute -right-1 -top-1" />
          <p className="pr-12 text-[12px] font-semibold">Hulp of maatwerk nodig?</p>
          <p className="mt-1 text-[11px] leading-relaxed text-white/55">Stel je vraag of vraag een component aan: we reageren binnen een werkdag.</p>
          <Link href={metLid("/account/berichten")} className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-white/75 hover:text-white">
            Stuur een bericht
            <ExternalLink className="h-3 w-3" aria-hidden />
          </Link>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-page/85 backdrop-blur-xl">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
            <Link href="/account" className="lg:hidden" aria-label="Naar je overzicht">
              <AllAccessLockup variant="inline" className="text-[1.05rem]" />
            </Link>
            <p className="hidden min-w-0 truncate text-[12px] text-ink-muted lg:block">
              {NAV.find((n) => actief(n.href))?.label ?? "Account"}
              {email && <span className="text-ink-subtle"> · {email}</span>}
            </p>
            <div className="flex items-center gap-1">
              <ThemeToggle className="text-ink-muted hover:bg-surface-sunken hover:text-ink" />
              <button
                type="button"
                onClick={uitloggen}
                disabled={bezig}
                className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-[12px] font-medium text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                <span className="hidden sm:inline">Uitloggen</span>
              </button>
            </div>
          </div>
          <nav aria-label="Ledendashboard" className="scrollbar-hide flex gap-1 overflow-x-auto px-3 pb-2 lg:hidden">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={metLid(href)}
                aria-current={actief(href) ? "page" : undefined}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium",
                  actief(href) ? "bg-ink text-page" : "text-ink-muted hover:bg-surface-sunken",
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden />
                {label}
                {href === "/account/berichten" && ongelezen > 0 && <span className="h-1.5 w-1.5 rounded-full bg-red-500" />}
              </Link>
            ))}
          </nav>
        </header>

        <div className="px-4 py-6 sm:px-6 lg:px-10 lg:py-9">{children}</div>
      </div>
    </div>
  );
}
