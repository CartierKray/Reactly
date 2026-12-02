import { CodeBlock } from "@/components/bibliotheek/code-block";

const CODE = `import { ShimmerButton } from "@/components/bibliotheek/shimmer-button";

// Een knop die uitnodigt om te klikken
export default function Hero() {
  const titel = "Websites die verkopen";
  return (
    <section className="py-24">
      <h1>{titel}</h1>
      <ShimmerButton>Start je aanvraag</ShimmerButton>
    </section>
  );
}`;

export default function CodeBlockDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <CodeBlock code={CODE} filename="app/page.tsx" highlight={[10]} />
    </div>
  );
}
