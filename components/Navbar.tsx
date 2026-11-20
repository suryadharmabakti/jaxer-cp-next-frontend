"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const links = [
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Portfolio", href: "/#portfolio" },
  { name: "Gallery", href: "/gallery" },
  { name: "Leadership", href: "/#team" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white transition-colors ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
        <Link href="/" aria-label="Jaxer Teknologi Indonesia — Home">
          <img src="/img/jti.png" alt="Jaxer Teknologi Indonesia" className="h-9 w-auto" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.name} href={l.href} className="text-sm text-muted transition-colors hover:text-brand">
              {l.name}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="btn btn-primary !px-5 !py-2.5"
          >
            Contact us
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="-mr-2 p-2 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white px-6 py-2 md:hidden">
          {[...links, { name: "Contact", href: "/#contact" }].map((l) => (
            <Link
              key={l.name}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 text-ink last:border-0"
            >
              {l.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
