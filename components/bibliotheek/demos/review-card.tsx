import { ReviewCard } from "@/components/bibliotheek/review-card";

export default function ReviewCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <ReviewCard
        title="Snel, duidelijk en mooi resultaat."
        text="Binnen drie weken stond onze nieuwe site live. Heldere afspraken en altijd snel antwoord op vragen."
        name="Noor Visser"
        date="28 november 2026"
      />
      <ReviewCard
        className="hidden md:block"
        rating={4}
        title="Veel meer aanvragen dan voorheen."
        text="Sinds de nieuwe site komen er wekelijks aanvragen binnen via Google. Alleen de livegang liep een paar dagen uit."
        name="Jesse de Wit"
        date="19 november 2026"
      />
    </div>
  );
}
