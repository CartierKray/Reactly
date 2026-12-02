import { Popover } from "@/components/bibliotheek/popover";

export default function PopoverDemo() {
  return (
    <div className="flex size-full items-start justify-center p-8 pt-16">
      <Popover
        trigger={
          <>
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="12" cy="12" r="9" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            Wat zit erin?
          </>
        }
      >
        <p className="font-semibold text-neutral-950 dark:text-white">Pakket Groei</p>
        <ul className="mt-2 space-y-1.5">
          <li>Tot tien pagina&apos;s met eigen ontwerp</li>
          <li>Blog en SEO-basis</li>
          <li>Maandelijkse rapportage</li>
        </ul>
        <a href="#prijzen" className="mt-3 inline-block font-medium text-neutral-950 underline underline-offset-4 dark:text-white">
          Alle pakketten bekijken
        </a>
      </Popover>
    </div>
  );
}
