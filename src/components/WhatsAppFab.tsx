import { formatPrice } from "@/lib/products";

type WhatsAppFabProps = {
  itemCount: number;
  total: number;
  hasDiscount?: boolean;
};

export function WhatsAppFab({
  itemCount,
  total,
  hasDiscount = false,
}: WhatsAppFabProps) {
  if (itemCount === 0) return null;

  return (
    <div className="fixed right-4 bottom-4 left-4 z-40 pb-[env(safe-area-inset-bottom,0px)] md:hidden">
      <a
        href="#order"
        className="flex min-h-14 items-center justify-between gap-3 rounded-2xl bg-navy px-4 py-3 text-cream shadow-xl ring-1 ring-gold/30"
      >
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            {itemCount} item{itemCount !== 1 ? "s" : ""} selected
          </p>
          <p className="truncate text-xs text-cream/70">
            {formatPrice(total)}
            {hasDiscount ? " with student discount" : ""}
          </p>
        </div>
        <span className="shrink-0 rounded-xl bg-gold px-4 py-2 text-sm font-bold text-navy">
          Checkout
        </span>
      </a>
    </div>
  );
}
