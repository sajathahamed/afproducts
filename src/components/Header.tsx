import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="AF Products logo"
            width={52}
            height={52}
            className="rounded-full"
            priority
          />
          <div className="hidden sm:block">
            <p className="font-serif text-lg font-bold leading-tight text-navy">
              AF Products
            </p>
            <p className="text-xs tracking-widest text-gold uppercase">
              Premium Quality
            </p>
          </div>
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6">
          <a
            href="#products"
            className="text-sm font-medium text-navy/80 transition-colors hover:text-gold"
          >
            Products
          </a>
          <a
            href="#order"
            className="rounded-full bg-navy px-4 py-2 text-sm font-medium text-cream transition-colors hover:bg-navy-light"
          >
            Order Now
          </a>
        </nav>
      </div>
    </header>
  );
}
