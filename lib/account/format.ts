/**
 * lib/account/format.ts
 *
 * Datums en bedragen in het ledendashboard (ook in de browser).
 */

export const datum = (unix: number) => new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(unix * 1000));

export const kortDatum = (unix: number) => new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "short" }).format(new Date(unix * 1000));

export const tijdstip = (unix: number) => {
  const d = new Date(unix * 1000);
  const vandaag = new Date();
  const zelfdeDag = d.toDateString() === vandaag.toDateString();
  return new Intl.DateTimeFormat("nl-NL", zelfdeDag ? { hour: "2-digit", minute: "2-digit" } : { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(d);
};

export const euroBedrag = (n: number) =>
  new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR", minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n);

/** Dagen tot een unix-tijd (naar boven afgerond, minimaal 0). */
export const dagenTot = (unix: number) => Math.max(0, Math.ceil((unix * 1000 - Date.now()) / (24 * 60 * 60 * 1000)));
