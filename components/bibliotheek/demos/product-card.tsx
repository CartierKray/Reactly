import { ProductCard } from "@/components/bibliotheek/product-card";

export default function ProductCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <ProductCard className="w-64" title="Lumen bureaulamp" price="€ 89" oldPrice="€ 119" badge="−25%" rating={5} reviews={128} colors={["#f59e0b", "#0ea5e9", "#171717"]} />
      <ProductCard className="hidden w-64 md:block" title="Noord vaas" price="€ 49" badge="Nieuw" rating={4} reviews={36} colors={["#10b981", "#ec4899"]} />
    </div>
  );
}
