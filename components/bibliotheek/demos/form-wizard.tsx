"use client";

import { FormWizard } from "@/components/bibliotheek/form-wizard";

const veld =
  "h-11 w-full rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-neutral-900 outline-none focus:border-neutral-400 dark:border-white/10 dark:bg-neutral-900 dark:text-white";
const label = "mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85";

export default function FormWizardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <FormWizard
        steps={[
          {
            title: "Wat wil je laten maken?",
            validate: (d) => (d.dienst ? null : "Kies een van de opties."),
            content: (
              <div className="grid grid-cols-2 gap-2">
                {["Website", "Webshop", "SEO", "Advertenties"].map((d) => (
                  <label key={d} className="flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 p-3 text-sm text-neutral-800 has-[:checked]:border-neutral-950 has-[:checked]:bg-neutral-50 dark:border-white/10 dark:text-white/85 dark:has-[:checked]:border-white/60 dark:has-[:checked]:bg-white/5">
                    <input type="radio" name="dienst" value={d} className="accent-neutral-950" />
                    {d}
                  </label>
                ))}
              </div>
            ),
          },
          {
            title: "Wat is je budget?",
            content: (
              <label className="block">
                <span className={label}>Budget</span>
                <select name="budget" className={veld} defaultValue="1500-3000">
                  <option value="tot-1500">Tot € 1.500</option>
                  <option value="1500-3000">€ 1.500 - € 3.000</option>
                  <option value="3000+">Meer dan € 3.000</option>
                </select>
              </label>
            ),
          },
          {
            title: "Hoe bereiken we je?",
            validate: (d) => (!d.naam?.trim() ? "Vul je naam in." : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email ?? "") ? "Vul een geldig e-mailadres in." : null),
            content: (
              <>
                <label className="block">
                  <span className={label}>Naam</span>
                  <input name="naam" autoComplete="name" className={veld} />
                </label>
                <label className="block">
                  <span className={label}>E-mail</span>
                  <input name="email" type="email" autoComplete="email" className={veld} />
                </label>
              </>
            ),
          },
        ]}
      />
    </div>
  );
}
