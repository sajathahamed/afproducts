import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { galleryItems } from "@/lib/gallery";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Browse ${SITE_NAME} premium pickle photography — jars, baskets, and authentic homemade presentations.`,
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <div className="bg-cream">
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-spice)_0%,_transparent_45%)] opacity-25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-gold)_0%,_transparent_50%)] opacity-15" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase sm:text-sm">
            Our Gallery / கேலரி
          </p>
          <h1 className="mt-3 font-serif text-3xl font-bold text-cream sm:text-4xl lg:text-5xl">
            Taste in Every Frame
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-cream/70 sm:text-base">
            Real product shots of AF Products pickles — from raw ingredients to
            packed jars. Fresh. Hygienic. Delicious.
          </p>
          <Link
            href="/#order"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-gold px-7 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
          >
            Order Now
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16" aria-label="Product gallery">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, index) => (
            <figure
              key={item.id}
              className="mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-gold/20 bg-white shadow-sm"
            >
              <div className="relative aspect-[4/5] bg-navy/5">
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.titleTa}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 3}
                />
              </div>
              <figcaption className="border-t border-gold/10 px-4 py-4">
                <p className="font-serif text-lg font-bold text-navy">
                  {item.title}
                </p>
                <p className="mt-0.5 font-tamil text-sm text-spice">
                  {item.titleTa}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy/60">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-spice/20 bg-gradient-to-br from-cream via-white to-gold/10 px-6 py-8 text-center sm:px-10">
          <p className="font-serif text-xl font-bold text-navy sm:text-2xl">
            Ready to taste the difference?
          </p>
          <p className="mx-auto mt-2 max-w-lg text-sm text-navy/60">
            Choose your pickles by weight and send your order on WhatsApp.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/#products"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-navy-light sm:w-auto"
            >
              Browse Products
            </Link>
            <Link
              href="/#order"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-spice/40 bg-spice px-7 py-3 text-sm font-semibold text-cream transition-colors hover:bg-spice-light sm:w-auto"
            >
              Order via WhatsApp
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
