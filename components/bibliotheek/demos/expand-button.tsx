import { Download, Pencil, Share2 } from "lucide-react";

import { ExpandButton } from "@/components/bibliotheek/expand-button";

export default function ExpandButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-4 p-8">
      <ExpandButton icon={<Share2 />} label="Delen" />
      <ExpandButton icon={<Download />} label="Downloaden" />
      <ExpandButton icon={<Pencil />} label="Bewerken" />
    </div>
  );
}
