import { StaggerGrid } from "@/components/bibliotheek/stagger-grid";

export default function StaggerGridDemo() {
  const kaarten = [
    { t: "Strategie", k: "#6366f1" },
    { t: "Design", k: "#ec4899" },
    { t: "Development", k: "#0ea5e9" },
    { t: "SEO", k: "#10b981" },
    { t: "Ads", k: "#f59e0b" },
    { t: "Groei", k: "#8b5cf6" },
  ];
  return (
    <div className="flex size-full items-center justify-center p-8">
      <StaggerGrid className="w-full max-w-3xl grid-cols-3" stagger={110}>
        {kaarten.map((c) => (
          <div key={c.t} className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950">
            <span className="block size-9 rounded-xl" style={{ background: c.k }} />
            <p className="mt-5 font-semibold text-neutral-950 dark:text-white">{c.t}</p>
            <p className="mt-1 text-xs text-neutral-500 dark:text-white/50">Vliegt na elkaar binnen</p>
          </div>
        ))}
      </StaggerGrid>
    </div>
  );
}
