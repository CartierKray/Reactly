import { TicketCard } from "@/components/bibliotheek/ticket-card";

export default function TicketCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <TicketCard event="Webdesign Live 2027" date="14 maart 2027" time="09:30" venue="De Doelen, Rotterdam" seat="B14" code="RLY-2027-0B14" color="#8b5cf6" />
    </div>
  );
}
