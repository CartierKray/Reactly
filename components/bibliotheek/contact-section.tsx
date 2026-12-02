"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Contact Section
 *
 * Een complete contactsectie: links de kop en manieren om contact op te
 * nemen, rechts een formulier dat bij verlaten van een veld controleert en
 * na versturen een bedankje toont. Geef onSubmit mee om het bericht echt te
 * versturen; zonder onSubmit toont het alleen de bevestiging.
 */

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSubmit"> {
  title?: string;
  intro?: string;
  methods?: { label: string; value: string; href?: string; icon: React.ReactNode }[];
  subjects?: string[];
  onSubmit?: (data: ContactData) => void | Promise<void>;
}

const VELD =
  "h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:ring-4 dark:bg-neutral-900 dark:text-white dark:placeholder:text-white/35";

export function ContactSection({
  title = "Laten we kennismaken",
  intro = "Vertel kort wat je zoekt. We reageren binnen één werkdag met een eerlijk advies.",
  methods = [],
  subjects = ["Nieuwe website", "Webshop", "SEO", "Advertenties", "Iets anders"],
  onSubmit,
  className,
  ...props
}: ContactSectionProps) {
  const [data, setData] = React.useState<ContactData>({ name: "", email: "", subject: subjects[0] ?? "", message: "" });
  const [aangeraakt, setAangeraakt] = React.useState<Record<string, boolean>>({});
  const [staat, setStaat] = React.useState<"open" | "bezig" | "klaar" | "fout">("open");
  const id = React.useId();

  const fouten = {
    name: data.name.trim().length < 2 ? "Vul je naam in." : "",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ? "" : "Vul een geldig e-mailadres in.",
    message: data.message.trim().length < 10 ? "Schrijf minstens een korte zin." : "",
  };
  const fout = (k: keyof typeof fouten) => (aangeraakt[k] ? fouten[k] : "");
  const rand = (k: keyof typeof fouten) =>
    fout(k) ? "border-red-400 focus:ring-red-500/10 dark:border-red-400/60" : "border-neutral-200 focus:border-neutral-400 focus:ring-neutral-900/5 dark:border-white/10 dark:focus:border-white/25 dark:focus:ring-white/5";
  const zet = (k: keyof ContactData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setData((d) => ({ ...d, [k]: e.target.value }));

  const verstuur = async (e: React.FormEvent) => {
    e.preventDefault();
    setAangeraakt({ name: true, email: true, message: true });
    if (fouten.name || fouten.email || fouten.message) return;
    setStaat("bezig");
    try {
      await onSubmit?.(data);
      setStaat("klaar");
    } catch {
      setStaat("fout");
    }
  };

  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-14">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
          <p className="mt-4 leading-relaxed text-neutral-600 dark:text-white/60">{intro}</p>
          {methods.length > 0 && (
            <ul className="mt-8 space-y-3">
              {methods.map((m) => (
                <li key={m.label}>
                  <a href={m.href ?? "#"} className="group flex items-center gap-4 rounded-2xl border border-neutral-200 p-4 transition hover:border-neutral-300 hover:bg-neutral-50 dark:border-white/10 dark:hover:border-white/20 dark:hover:bg-white/[0.03]">
                    <span className="grid size-10 place-items-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 [&_svg]:size-[18px]">{m.icon}</span>
                    <span>
                      <span className="block text-xs text-neutral-500 dark:text-white/45">{m.label}</span>
                      <span className="block font-medium text-neutral-950 dark:text-white">{m.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-neutral-50/60 p-6 dark:border-white/10 dark:bg-white/[0.03]">
          {staat === "klaar" ? (
            <div role="status" className="grid min-h-80 place-items-center text-center">
              <div>
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <p className="mt-4 text-lg font-semibold text-neutral-950 dark:text-white">Bedankt, {data.name.split(" ")[0]}!</p>
                <p className="mt-1 text-sm text-neutral-500 dark:text-white/50">We nemen binnen één werkdag contact op via {data.email}.</p>
              </div>
            </div>
          ) : (
            <form noValidate onSubmit={verstuur} className="grid gap-4 sm:grid-cols-2">
              {(["name", "email"] as const).map((k) => (
                <div key={k}>
                  <label htmlFor={`${id}-${k}`} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
                    {k === "name" ? "Naam" : "E-mail"}
                  </label>
                  <input
                    id={`${id}-${k}`}
                    type={k === "email" ? "email" : "text"}
                    autoComplete={k === "email" ? "email" : "name"}
                    value={data[k]}
                    onChange={zet(k)}
                    onBlur={() => setAangeraakt((a) => ({ ...a, [k]: true }))}
                    aria-invalid={!!fout(k)}
                    aria-describedby={fout(k) ? `${id}-${k}-fout` : undefined}
                    className={cn(VELD, rand(k))}
                  />
                  {fout(k) && (
                    <p id={`${id}-${k}-fout`} className="mt-1.5 text-xs text-red-500">
                      {fout(k)}
                    </p>
                  )}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-subject`} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
                  Onderwerp
                </label>
                <select id={`${id}-subject`} value={data.subject} onChange={zet("subject")} className={cn(VELD, "border-neutral-200 focus:border-neutral-400 focus:ring-neutral-900/5 dark:border-white/10")}>
                  {subjects.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
                  Bericht
                </label>
                <textarea
                  id={`${id}-message`}
                  rows={4}
                  value={data.message}
                  onChange={zet("message")}
                  onBlur={() => setAangeraakt((a) => ({ ...a, message: true }))}
                  aria-invalid={!!fout("message")}
                  aria-describedby={fout("message") ? `${id}-message-fout` : undefined}
                  className={cn(VELD, "h-auto resize-none py-3", rand("message"))}
                />
                {fout("message") && (
                  <p id={`${id}-message-fout`} className="mt-1.5 text-xs text-red-500">
                    {fout("message")}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 sm:col-span-2">
                <p className="text-xs text-neutral-500 dark:text-white/45">{staat === "fout" ? "Versturen mislukte, probeer het opnieuw." : "We delen je gegevens met niemand."}</p>
                <button
                  type="submit"
                  disabled={staat === "bezig"}
                  className="inline-flex h-11 shrink-0 items-center rounded-xl bg-neutral-950 px-5 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90"
                >
                  {staat === "bezig" ? "Versturen…" : "Verstuur bericht"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
