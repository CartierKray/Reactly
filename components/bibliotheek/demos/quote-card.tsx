import { QuoteCard } from "@/components/bibliotheek/quote-card";

export default function QuoteCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <QuoteCard quote="Een mooie website is leuk. Een website die elke week nieuwe klanten oplevert, is goud waard." name="Marieke Bos" role="Eigenaar, Bakkerij Bos" color="#f59e0b" />
    </div>
  );
}
