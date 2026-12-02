import { WaitlistSection } from "@/components/bibliotheek/waitlist-section";

export default function WaitlistSectionDemo() {
  return (
    <div className="flex size-full items-center justify-center overflow-y-auto p-6">
      <WaitlistSection className="max-w-3xl" badge="Lancering in januari" title="De nieuwe Reactly-app komt eraan" />
    </div>
  );
}
