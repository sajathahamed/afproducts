import {
  COMPANY_ADDRESS,
  COMPANY_PHONE,
  WHATSAPP_NUMBER,
} from "@/lib/products";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-gold">{SITE_NAME}</h3>
            <p className="mt-2 text-sm text-cream/70">{SITE_TAGLINE}</p>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              Premium pickles and red rice flour, crafted with care for your
              table. Order online via WhatsApp — delivery across Sri Lanka.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-gold uppercase">
              Contact / தொடர்பு
            </h4>
            <address className="mt-3 space-y-2 text-sm not-italic text-cream/80">
              <p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-gold"
                >
                  WhatsApp: {COMPANY_PHONE}
                </a>
              </p>
              <p>{COMPANY_ADDRESS}</p>
              <p>Sri Lanka</p>
            </address>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-sm font-semibold tracking-wider text-gold uppercase">
              Order / ஆர்டர்
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-cream/80">
              Select products, fill in your details, and send your order via
              WhatsApp. We confirm availability and arrange delivery.
            </p>
            <a
              href="/#order"
              className="mt-4 inline-flex min-h-11 items-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-gold-light"
            >
              Order Now
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-cream/10 pt-6 text-center text-xs text-cream/50 sm:mt-10">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
