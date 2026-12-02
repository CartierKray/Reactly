import { FeedbackWidget } from "@/components/bibliotheek/feedback-widget";

export default function FeedbackWidgetDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <FeedbackWidget question="Hoe beviel het opleveren van je website?" />
    </div>
  );
}
