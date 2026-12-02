import type { OnderdeelDocs } from "@/lib/bibliotheek-docs";

/**
 * components/site/bibliotheek/PropsTabel.tsx
 *
 * De props per geëxporteerde component, als nette tabel die op telefoon
 * zijwaarts scrolt.
 */
export function PropsTabel({ props }: { props: OnderdeelDocs["props"] }) {
  return (
    <div className="space-y-8">
      {props.map((p) => (
        <div key={p.component}>
          <p className="font-mono text-[13px] font-semibold text-ink">
            <span className="text-ink-subtle">&lt;</span>
            {p.component}
            <span className="text-ink-subtle"> /&gt;</span>
          </p>
          <div className="mt-3 overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
            <table className="w-full min-w-[560px] text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-line bg-surface-sunken/60 text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Prop
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Type
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Standaard
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Uitleg
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {p.rijen.map((r) => (
                  <tr key={r.naam} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3">
                      <code className="rounded-md bg-[rgb(var(--tone)/0.1)] px-1.5 py-0.5 font-mono text-[12px] font-medium text-[color:color-mix(in_srgb,rgb(var(--tone))_70%,black)] dark:text-[rgb(var(--tone))]">
                        {r.naam}
                      </code>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[11.5px] text-ink-muted">{r.type}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[11.5px] text-ink-muted">{r.standaard ?? "—"}</td>
                    <td className="px-4 py-3 leading-relaxed text-ink-muted">{r.uitleg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
