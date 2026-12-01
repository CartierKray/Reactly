import { Bell, Heart, Settings, Share2 } from "lucide-react";

import { IconButton } from "@/components/bibliotheek/icon-button";

export default function IconButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-8 text-center">
      <p className="max-w-sm text-sm text-neutral-600 dark:text-white/60">Ga met je muis over een knop voor de tooltip.</p>
      <div className="flex gap-3">
        <IconButton label="Meldingen">
          <Bell />
        </IconButton>
        <IconButton label="Bewaren" variant="ghost">
          <Heart />
        </IconButton>
        <IconButton label="Delen">
          <Share2 />
        </IconButton>
        <IconButton label="Instellingen" variant="solid">
          <Settings />
        </IconButton>
      </div>
    </div>
  );
}
