import { CartButton } from "@/components/bibliotheek/cart-button";

export default function CartButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-64 overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="h-40 bg-gradient-to-br from-amber-300 to-orange-500" />
        <div className="p-4">
          <p className="font-semibold text-neutral-950 dark:text-white">Lumen bureaulamp</p>
          <p className="text-sm text-neutral-500 dark:text-white/50">€ 89</p>
          <CartButton className="mt-4 w-full" />
        </div>
      </div>
    </div>
  );
}
