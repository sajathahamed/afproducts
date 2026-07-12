"use client";

import Image from "next/image";
import { formatPrice, formatWeight, type Product } from "@/lib/products";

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
  const categoryEn = product.category === "pickle" ? "Pickle" : "Flour";
  const categoryTa = product.category === "pickle" ? "ஊறுகாய்" : "மாவு";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-gold/20 bg-white shadow-sm transition-all duration-300 hover:border-gold/50 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream">
        <Image
          src={product.image}
          alt={`${product.name} — ${product.nameTa}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <span className="absolute top-3 right-3 rounded-full bg-navy/90 px-3 py-1 text-xs font-medium tracking-wide text-cream uppercase backdrop-blur-sm">
          {categoryEn} / {categoryTa}
        </span>
        <span className="absolute bottom-3 left-3 rounded-full bg-spice/95 px-3 py-1 text-xs font-semibold tracking-wide text-cream backdrop-blur-sm">
          {formatWeight(product.weightGrams)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold text-navy">{product.name}</h3>
        <p className="mt-0.5 font-tamil text-base font-medium text-navy/70">
          {product.nameTa}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/60">
          {product.description}
        </p>
        <p className="mt-2 font-tamil text-sm leading-relaxed text-navy/50">
          {product.descriptionTa}
        </p>

        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="text-base font-semibold text-gold">
            {formatPrice(product.price)}
          </p>
          <p className="text-right text-xs font-medium text-spice">
            Net {formatWeight(product.weightGrams)}
            <span className="block text-navy/40">without packing</span>
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-gold/10 pt-4">
          <div>
            <span className="block text-sm font-medium text-navy/70">
              Quantity
            </span>
            <span className="text-xs font-tamil text-navy/40">அளவு</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onQuantityChange(product.id, Math.max(0, quantity - 1))
              }
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-lg text-navy transition-colors hover:border-gold hover:bg-gold/10 disabled:opacity-30"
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
              className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-lg text-navy transition-colors hover:border-gold hover:bg-gold/10"
              aria-label={`Increase ${product.name} quantity`}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
