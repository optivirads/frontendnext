"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#223822] bg-[var(--brand-primary)]">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center">
            <img
              src="/logo-horizontal.png"
              alt="OptiVir Ads"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <nav className="hidden gap-6 text-sm font-medium text-white/90 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative transition hover:text-[#dce7d7] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#dce7d7] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="ov-press rounded-md p-2 text-white md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>

        <div className={`ov-mobile-nav md:hidden ${isOpen ? "is-open" : ""}`}>
          <div>
            <nav className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 text-sm font-medium text-white">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-md px-2 py-2 transition hover:bg-white/10 hover:pl-4"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}