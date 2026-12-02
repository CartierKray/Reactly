import { LogoCarousel } from "@/components/bibliotheek/logo-carousel";

const MERKEN: { naam: string; vorm: React.ReactNode }[] = [
  { naam: "Lumen", vorm: <circle cx="12" cy="12" r="8" /> },
  { naam: "Noord", vorm: <path d="M12 3 21 20H3z" /> },
  { naam: "Vela", vorm: <rect x="4" y="4" width="16" height="16" rx="4" /> },
  { naam: "Atelier", vorm: <path d="M12 3a9 9 0 1 0 9 9h-9z" /> },
  { naam: "Groen", vorm: <path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15Z" /> },
  { naam: "Bos & Co", vorm: <path d="M4 12h16M12 4v16" strokeWidth="4" stroke="currentColor" /> },
  { naam: "Studio K", vorm: <path d="M6 4h5v16H6zM13 4h5v7h-5z" /> },
  { naam: "Haven", vorm: <path d="M3 15c3-4 6-4 9 0s6 4 9 0V20H3z" /> },
  { naam: "Kade", vorm: <circle cx="9" cy="12" r="6" /> },
];

export default function LogoCarouselDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 p-8">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-white/45">Zij gingen je voor</p>
      <LogoCarousel
        className="w-full max-w-xl"
        logos={MERKEN.map((m) => (
          <span key={m.naam} className="flex items-center gap-2 text-lg font-semibold tracking-tight text-neutral-500 dark:text-white/55">
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
              {m.vorm}
            </svg>
            {m.naam}
          </span>
        ))}
      />
    </div>
  );
}
