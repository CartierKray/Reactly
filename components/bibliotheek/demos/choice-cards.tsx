import { Bot, Megaphone, PenTool, Search } from "lucide-react";

import { ChoiceCards } from "@/components/bibliotheek/choice-cards";

export default function ChoiceCardsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-xl">
        <p className="mb-4 text-sm font-semibold text-neutral-950 dark:text-white">Waar kunnen we je mee helpen?</p>
        <ChoiceCards
          label="Diensten"
          multiple
          defaultValue={["design"]}
          options={[
            { value: "design", title: "Webdesign", description: "Een site op maat die verkoopt.", icon: <PenTool /> },
            { value: "seo", title: "SEO", description: "Gevonden worden in Google.", icon: <Search /> },
            { value: "ads", title: "Ads", description: "Leads via Google en Meta.", icon: <Megaphone /> },
            { value: "ai", title: "AI-chatbot", description: "Dag en nacht leads binnenhalen.", icon: <Bot /> },
          ]}
        />
      </div>
    </div>
  );
}
