import { HeaderNav } from "@/components/bibliotheek/header-nav";

export default function HeaderNavDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-3xl overflow-y-auto rounded-3xl border border-neutral-200 bg-[radial-gradient(circle_at_20%_0%,#e0e7ff,transparent_50%)] dark:border-white/10 dark:bg-[radial-gradient(circle_at_20%_0%,#1e1b4b,transparent_50%)]">
        <HeaderNav
          logo={<span className="text-lg font-bold italic text-neutral-950 dark:text-white">Reactly</span>}
          links={[
            { label: "Diensten", href: "#diensten" },
            { label: "Werk", href: "#werk" },
            { label: "Prijzen", href: "#prijzen" },
            { label: "Contact", href: "#contact" },
          ]}
          cta={{ label: "Start je aanvraag", href: "#offerte" }}
        />
        <div className="px-6 py-10">
          <p className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">Scroll in dit vak</p>
          <p className="mt-2 text-sm text-neutral-500 dark:text-white/50">De balk wordt van glas zodra je scrolt.</p>
          <div className="mt-8 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 rounded-2xl bg-white/60 dark:bg-white/[0.04]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
