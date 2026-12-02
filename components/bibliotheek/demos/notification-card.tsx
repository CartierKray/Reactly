import { CalendarCheck, CreditCard, MessageCircle } from "lucide-react";

import { NotificationCard } from "@/components/bibliotheek/notification-card";

export default function NotificationCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-3 rounded-[2rem] bg-[radial-gradient(circle_at_20%_10%,#c4b5fd,transparent_55%),radial-gradient(circle_at_80%_90%,#67e8f9,transparent_55%),#e0e7ff] p-4 dark:bg-[radial-gradient(circle_at_20%_10%,#4c1d95,transparent_55%),radial-gradient(circle_at_80%_90%,#155e75,transparent_55%),#0b0b14]">
        <NotificationCard app="Betalingen" icon={<CreditCard />} color="#6366f1" title="Nieuwe bestelling" text="Marieke kocht 2× Lumen bureaulamp voor € 178." />
        <NotificationCard app="Agenda" icon={<CalendarCheck />} color="#f59e0b" title="Afspraak ingepland" text="Kennismaking met Studio Lumen, morgen om 10:00." time="2 min" delay={250} />
        <NotificationCard app="Berichten" icon={<MessageCircle />} color="#22c55e" title="Thijs van Fit & Co" text="Top, de nieuwe site staat live! Wat een verschil." time="5 min" delay={500} />
      </div>
    </div>
  );
}
