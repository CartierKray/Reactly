/**
 * components/site/CtaBand.tsx  (Server Component)
 *
 * Filmische afsluiter: een diep vlak (nachtblauw in licht, bijna zwart in
 * donker) met zacht licht, drijvende rook, raster, filmkorrel en de zwarte
 * Rubik's cube: vanaf laptop groot en bewegend, half over de rand van het vlak.
 * Voor wie liever laat bouwen: de knop gaat naar www.reactly.nl.
 */

import { ButtonLink } from "./Button";
import { WoordmerkWatermerk } from "./Brand";
import { CubeStage } from "./CubeStage";
import Smoke from "./Smoke";
import { Container } from "./Layout";
import Reveal from "./Reveal";
import { BUREAU } from "@/lib/site";

export default function CtaBand({
  title = (
    <>
      Liever een website <span className="text-gradient">volledig op maat?</span>
    </>
  ),
  text = "Geen tijd om zelf te bouwen? Het team achter deze componenten ontwerpt en bouwt je website, van eerste schets tot livegang.",
}: {
  title?: React.ReactNode;
  text?: string;
}) {
  return (
    <section data-stil-buiten-beeld="" className="py-12 md:py-16">
      <Container>
        <Reveal className="noise deep relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-page px-6 py-16 text-white sm:px-12 md:py-20 lg:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -left-24 -top-32 h-[460px] w-[460px] bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
            <div className="absolute -bottom-40 right-0 h-[480px] w-[600px] bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
            <Smoke intensity={0.4} />
            <div className="bg-grid mask-radial absolute inset-0 opacity-30" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <WoordmerkWatermerk className="absolute -bottom-[0.18em] -left-[0.04em] text-[clamp(7rem,18vw,15rem)] opacity-70" />
          </div>

          <CubeStage className="absolute -bottom-[250px] -right-[110px] hidden h-[640px] w-[640px] lg:block xl:-right-[60px]" zoom={1.3} />
          <div className="relative">
            <div className="text-center lg:max-w-[56%] lg:text-left">
              <p className="eyebrow justify-center lg:justify-start">
                <span aria-hidden className="h-px w-7 bg-gradient-to-r from-transparent to-white/40" />
                <span className="text-white/60">Laten we bouwen</span>
              </p>
              <h2 className="mt-5 text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[2.6rem] md:text-[3.4rem]">
                {title}
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[14px] leading-relaxed text-white/70 md:text-[15.5px] lg:mx-0">{text}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <ButtonLink href={BUREAU.home} external={false} size="lg" arrow="right">
                  Website laten maken
                </ButtonLink>
                <ButtonLink href="/contact" variant="glass" size="lg">
                  Stel een vraag
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
