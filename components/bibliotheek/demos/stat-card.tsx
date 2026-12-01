import { StatCard } from "@/components/bibliotheek/stat-card";

export default function StatCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="grid w-full max-w-3xl gap-4 sm:grid-cols-3">
        <StatCard label="Omzet" value="€ 86.250" delta={18.2} data={[12, 18, 15, 22, 21, 30, 28, 36, 41, 39, 48]} color="#10b981" />
        <StatCard label="Leads" value="1.284" delta={9.6} data={[30, 28, 35, 33, 40, 38, 44, 49, 47, 55, 58]} color="#6366f1" />
        <StatCard label="Kosten per lead" value="€ 7,40" delta={-12.5} deltaLabel="lager is beter" data={[14, 13, 13.5, 12, 11.4, 11, 10.2, 9.1, 8.4, 7.9, 7.4]} color="#f59e0b" />
      </div>
    </div>
  );
}
