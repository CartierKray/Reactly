import { BarChart3, Calendar, CreditCard, FileText, Mail, MessageCircle, ShoppingBag, Users } from "lucide-react";

import { IntegrationsSection } from "@/components/bibliotheek/integrations-section";

export default function IntegrationsSectionDemo() {
  return (
    <div className="flex size-full items-center justify-center overflow-y-auto p-8">
      <IntegrationsSection
        className="max-w-4xl"
        integrations={[
          { name: "Betalingen", icon: <CreditCard />, color: "#6366f1" },
          { name: "Agenda", icon: <Calendar />, color: "#0ea5e9" },
          { name: "Mail", icon: <Mail />, color: "#f59e0b" },
          { name: "CRM", icon: <Users />, color: "#10b981" },
          { name: "Webshop", icon: <ShoppingBag />, color: "#ec4899" },
          { name: "Chat", icon: <MessageCircle />, color: "#22c55e" },
          { name: "Facturen", icon: <FileText />, color: "#64748b" },
          { name: "Analytics", icon: <BarChart3 />, color: "#8b5cf6" },
        ]}
      />
    </div>
  );
}
