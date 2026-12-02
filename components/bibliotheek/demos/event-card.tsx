import { EventCard } from "@/components/bibliotheek/event-card";

export default function EventCardDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 p-8">
      <EventCard day="14" month="jan" title="Webinar: zo haal je meer uit Google Ads" time="19:30" location="Online" attendees={86} tag="Webinar" color="#6366f1" />
      <EventCard day="06" month="feb" title="Workshop: je eigen huisstijl in één middag" time="13:00" location="Rotterdam" attendees={18} tag="Workshop" color="#f59e0b" cta="Plek reserveren" />
    </div>
  );
}
