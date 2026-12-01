"use client";

/**
 * app/dashboard/login/page.tsx
 *
 * Inloggen op het interne dashboard: één wachtwoord, premium en rustig. Na
 * inloggen terug naar waar je heen wilde (?next=…).
 */

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, LockKeyhole, Mail, MailCheck } from "lucide-react";

import { AllAccessLockup } from "@/components/site/AllAccess";
import { RubikCube } from "@/components/site/RubikCube";

export default function LoginPage() {
  const router = useRouter();
  const [bezig, setBezig] = React.useState(false);
  const [fout, setFout] = React.useState<string | null>(null);
  const [modus, setModus] = React.useState<"wachtwoord" | "mail">("wachtwoord");
  const [verstuurd, setVerstuurd] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (new URLSearchParams(window.location.search).get("fout") === "link") {
      setFout("Deze inloglink is verlopen of ongeldig. Vraag een nieuwe aan.");
      setModus("mail");
    }
  }, []);

  async function stuurLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get("email") ?? "");
    setBezig(true);
    setFout(null);
    try {
      const res = await fetch("/api/beheer/inloglink", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message || "Dat lukte even niet");
      setVerstuurd(data?.message ?? "Check je mail.");
    } catch (err) {
      setFout(err instanceof Error ? err.message : "Dat lukte even niet");
    }
    setBezig(false);
  }

  async function verstuur(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password") ?? "");
    setBezig(true);
    setFout(null);
    try {
      const res = await fetch("/api/dashboard/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || "Inloggen mislukt");
      const next = new URLSearchParams(window.location.search).get("next");
      router.replace(next && next.startsWith("/dashboard") ? next : "/dashboard");
      router.refresh();
    } catch (err) {
      setFout(err instanceof Error ? err.message : "Inloggen mislukt");
      setBezig(false);
    }
  }

  return (
    <div className="deep noise relative grid min-h-[100dvh] place-items-center overflow-hidden bg-page px-4 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,255,255,0.09),transparent)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-20" />
      </div>
      <div className="relative w-full max-w-[380px]">
        <div className="mb-6 flex justify-center">
          <RubikCube size={70} pose="front" className="animate-float" priority />
        </div>
        <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-7 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <div className="flex items-start justify-between gap-3">
            <AllAccessLockup className="items-start text-[1.6rem]" />
            <span className="rounded-md border border-white/12 bg-white/[0.06] px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-white/60">Dashboard</span>
          </div>
          <h1 className="mt-5 text-[1.3rem] font-medium tracking-[-0.01em]">Welkom terug</h1>
          <p className="mt-1 text-[12.5px] text-white/60">Alleen voor het team van Reactly.</p>
          {modus === "mail" ? (
            verstuurd ? (
              <div role="status" className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.05] p-3.5">
                <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden />
                <p className="text-[12.5px] leading-relaxed text-white/75">{verstuurd}</p>
              </div>
            ) : (
              <form onSubmit={stuurLink} className="mt-6 grid gap-3">
                <label className="relative block">
                  <span className="sr-only">E-mailadres van een beheerder</span>
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" aria-hidden />
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="E-mailadres van een beheerder"
                    className="w-full rounded-xl border border-white/12 bg-white/[0.06] py-3 pl-10 pr-3 text-[13.5px] text-white outline-none placeholder:text-white/40 focus:border-white/40"
                  />
                </label>
                {fout && <p className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-[12px] text-red-300">{fout}</p>}
                <button type="submit" disabled={bezig} className="btn btn-primary w-full disabled:opacity-60">
                  {bezig ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
                  Stuur inloglink
                  {!bezig && <ArrowRight className="h-4 w-4" aria-hidden />}
                </button>
              </form>
            )
          ) : (
          <form onSubmit={verstuur} className="mt-6 grid gap-3">
            <label className="relative block">
              <span className="sr-only">Wachtwoord</span>
              <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" aria-hidden />
              <input
                name="password"
                type="password"
                required
                autoFocus
                autoComplete="current-password"
                placeholder="Wachtwoord"
                className="w-full rounded-xl border border-white/12 bg-white/[0.06] py-3 pl-10 pr-3 text-[13.5px] text-white outline-none placeholder:text-white/40 focus:border-white/40"
              />
            </label>
            {fout && <p className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-[12px] text-red-300">{fout}</p>}
            <button type="submit" disabled={bezig} className="btn btn-primary w-full disabled:opacity-60">
              {bezig ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
              Inloggen
              {!bezig && <ArrowRight className="h-4 w-4" aria-hidden />}
            </button>
          </form>
          )}
          <button
            type="button"
            onClick={() => {
              setModus(modus === "wachtwoord" ? "mail" : "wachtwoord");
              setFout(null);
              setVerstuurd(null);
            }}
            className="mt-4 w-full text-center text-[12px] text-white/55 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            {modus === "wachtwoord" ? "Inloggen met een link per mail (beheerders)" : "Inloggen met het wachtwoord"}
          </button>
          <a
            href="/account"
            className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[12px] text-white/70 transition-colors hover:border-white/25 hover:text-white"
          >
            <span>
              <span className="block font-semibold text-white">Lid van Reactly All Access?</span>
              Log in op je ledendashboard
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
