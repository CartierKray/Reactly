/**
 * lib/holidays.ts
 *
 * De vrije feestdagen in Nederland. Op die dagen zijn we gesloten, net als op
 * www.reactly.nl.
 */

const DAY_MS = 86_400_000;

/** Eerste paasdag. Daar hangen Hemelvaart en Pinksteren aan vast. */
function easterSunday(year: number) {
  const { floor } = Math;
  const [a, b, c] = [year % 19, floor(year / 100), year % 100];
  const h = (19 * a + b - floor(b / 4) - floor((b - floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * floor((a + 11 * h + 22 * l) / 451) + 114;
  return Date.UTC(year, floor(n / 31) - 1, (n % 31) + 1);
}

/** De naam van de feestdag op deze datum, of niets. */
export function holidayName(year: number, month: number, day: number): string | undefined {
  const on = (m: number, d: number) => Date.UTC(year, m - 1, d);
  const easter = easterSunday(year);
  // Valt 27 april op zondag, dan is Koningsdag een dag eerder.
  const kingsDay = on(4, new Date(on(4, 27)).getUTCDay() ? 27 : 26);
  const days: [number, string][] = [
    [on(1, 1), "Nieuwjaarsdag"],
    [easter, "eerste paasdag"],
    [easter + DAY_MS, "tweede paasdag"],
    [kingsDay, "Koningsdag"],
    [easter + 39 * DAY_MS, "Hemelvaartsdag"],
    [easter + 49 * DAY_MS, "eerste pinksterdag"],
    [easter + 50 * DAY_MS, "tweede pinksterdag"],
    [on(12, 25), "eerste kerstdag"],
    [on(12, 26), "tweede kerstdag"],
  ];
  return days.find(([at]) => at === on(month, day))?.[1];
}
