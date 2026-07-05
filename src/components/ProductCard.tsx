"use client";

import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
  quantity: number;
  onQuantityChange: (id: string, quantity: number) => void;
};

export function ProductCard({
  product,
  quantity,
  onQuantityChange,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col rounded-2xl border border-gold/20 bg-white p-6 shadow-sm transition-all duration-300 hover:border-gold/50 hover:shadow-md">
      <div className="mb-4 flex items-start justify-between">
        <span
          className="flex h-14 w-14 items-center justify-center rounded-xl bg-cream text-3xl"
          aria-hidden
        >
          {product.icon}
        </span>
        <span className="rounded-full bg-navy/5 px-3 py-1 text-xs font-medium tracking-wide text-navy/60 uppercase">
          {product.category === "pickle" ? "Pickle" : "Flour"}
        </span>
      </div>
      <h3 className="font-serif text-xl font-bold text-navy">{product.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy/60">
        {product.description}
      </p>
      <p className="mt-3 text-sm font-medium text-gold">Price on request</p>
      <div className="mt-5 flex items-center justify-between border-t border-gold/10 pt-4">
        <span className="text-sm font-medium text-navy/70">Quantity</span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() =>
              onQuantityChange(product.id, Math.max(0, quantity - 1))
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:border-gold hover:bg-gold/10 disabled:opacity-30"
            disabled={quantity === 0}
            aria-label={`Decrease ${product.name} quantity`}
          >
            −
          </button>
          <span className="w-6 text-center font-semibold text-navy">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onQuantityChange(product.id, quantity + 1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:border-gold hover:bg-gold/10"
            aria-label={`Increase ${product.name} quantity`}
          >
            +
          </button>
        </div>
      </div>
    </article>
  );
}
