import { NotificationCenter } from "@/components/bibliotheek/notification-center";

export default function NotificationCenterDemo() {
  return (
    <div className="flex size-full items-start justify-end p-8 pr-[18%] pt-12">
      <NotificationCenter
        items={[
          { id: "1", title: "Nieuwe aanvraag van Studio Lumen", text: "Website met portfolio en blog", time: "2 min" },
          { id: "2", title: "Factuur 2026-042 is betaald", text: "€ 3.250 van Bakkerij Bos", time: "1 uur" },
          { id: "3", title: "Je site is 100% snel", text: "PageSpeed-score voor fitenco.nl", time: "gisteren" },
          { id: "4", title: "Review van Noor Visser", text: "Vijf sterren, met een mooie tekst", time: "2 dagen", read: true },
        ]}
      />
    </div>
  );
}
