import { HighlightText } from "@/components/bibliotheek/highlight-text";

export default function HighlightTextDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8 text-center">
      <h3 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-neutral-950 md:text-5xl dark:text-white">
        Websites die niet alleen mooi zijn, maar <HighlightText>echt verkopen</HighlightText> en{" "}
        <HighlightText color="rgb(244 114 182 / 0.45)" delay={700}>
          blijven groeien
        </HighlightText>
        .
      </h3>
    </div>
  );
}
