import { COMPANY_ADDRESS, COMPANY_PHONE } from "@/lib/products";

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="font-serif text-xl font-bold text-gold">AF Products</h3>
            <p className="mt-2 text-sm text-cream/70">
              Fresh • Hygienic • Delicious
            </p>
            <p className="mt-4 text-sm text-cream/70">
              Premium pickles and red rice flour, crafted with care for your
              table.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-gold uppercase">
              Contact
            </h4>
            <p className="mt-3 text-sm text-cream/80">
              <a
                href="https://wa.me/94773529674"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold"
              >
                WhatsApp: {COMPANY_PHONE}
              </a>
            </p>
            <p className="mt-2 text-sm text-cream/80">{COMPANY_ADDRESS}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold tracking-wider text-gold uppercase">
              Order
            </h4>
            <p className="mt-3 text-sm text-cream/80">
              Place your order through our website and we will confirm via
              WhatsApp. Delivery details can be arranged after confirmation.
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-cream/10 pt-6 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} AF Products. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
