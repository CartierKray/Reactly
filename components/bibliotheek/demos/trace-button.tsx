import { TraceButton } from "@/components/bibliotheek/trace-button";

export default function TraceButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-5 p-8">
      <TraceButton>Bekijk cases</TraceButton>
      <TraceButton color="#10b981">Plan een gesprek</TraceButton>
      <TraceButton color="#f43f5e">Lees meer</TraceButton>
    </div>
  );
}
