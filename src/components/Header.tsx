"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/#products", label: "Products", labelTa: "பொருட்கள்" },
  { href: "/gallery", label: "Gallery", labelTa: "கேலரி" },
  { href: "/#order", label: "Order", labelTa: "ஆர்டர்" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-cream/95 backdrop-blur-md supports-[backdrop-filter]:bg-cream/90">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          onClick={closeMenu}
        >
          <Image
            src="/logo.png"
            alt="AF Products — Premium pickles and red rice flour"
            width={48}
            height={48}
            className="h-11 w-11 shrink-0 rounded-full sm:h-[52px] sm:w-[52px]"
            priority
          />
          <div className="min-w-0">
            <p className="truncate font-serif text-base font-bold leading-tight text-navy sm:text-lg">
              AF Products
            </p>
            <p className="truncate text-[10px] tracking-widest text-gold uppercase sm:text-xs">
              Premium Quality
            </p>
          </div>
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-navy/80 transition-colors hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/#order"
            className="rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-navy-light"
          >
            Order Now
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="/#order"
            className="rounded-full bg-navy px-3.5 py-2 text-xs font-semibold text-cream sm:px-4 sm:text-sm"
          >
            Order
          </a>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 text-navy"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          className="border-t border-gold/20 bg-cream px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-12 items-center justify-between rounded-xl px-3 text-base font-medium text-navy transition-colors hover:bg-gold/10"
                  onClick={closeMenu}
                >
                  <span>{link.label}</span>
                  <span className="font-tamil text-sm text-navy/50">
                    {link.labelTa}
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://wa.me/94773529674"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-12 items-center justify-center rounded-xl bg-[#25D366] px-4 text-base font-semibold text-white"
                onClick={closeMenu}
              >
                WhatsApp Us
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
