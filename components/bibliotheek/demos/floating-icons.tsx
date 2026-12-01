import { Cloud, CreditCard, Database, Github, Mail, MessageSquare, ShoppingBag, Zap } from "lucide-react";

import { FloatingIcons } from "@/components/bibliotheek/floating-icons";

export default function FloatingIconsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <FloatingIcons
        className="grid h-[22rem] w-full max-w-2xl place-items-center"
        radius={38}
        items={[<Github key="1" />, <Mail key="2" />, <CreditCard key="3" />, <Database key="4" />, <Cloud key="5" />, <ShoppingBag key="6" />, <MessageSquare key="7" />, <Zap key="8" />]}
      >
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-500">Integraties</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">Werkt met al je tools</h3>
        </div>
      </FloatingIcons>
    </div>
  );
}
