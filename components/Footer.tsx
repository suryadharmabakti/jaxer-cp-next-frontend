"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import DevCredits, { getDevelopers } from "./DevCredits";

const nav = [
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Portfolio", href: "/#portfolio" },
  { name: "Gallery", href: "/gallery" },
  { name: "Leadership", href: "/#team" },
  { name: "Contact", href: "/#contact" },
];

const brands = [
  { name: "QRUPI", href: "https://qrupi.academy/" },
  { name: "MDN Tech", href: "https://mdnindonesia.co.id/" },
  { name: "JAHRIS", href: "https://jahris.id/" },
  { name: "Jaxlab", href: "https://jaxlabofficial.id/" },
];

/** Live Jakarta time, a small "we're open" signal. */
function JakartaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{time || "--:--:--"}</span>;
}

/** Copyright line; a quick triple click opens the development team credits. */
function CopyrightButton() {
  const [open, setOpen] = useState(false);
  const clicks = useRef(0);
  const last = useRef(0);
  const close = useCallback(() => setOpen(false), []);

  const onClick = () => {
    // count quick successive clicks (works for mouse and touch)
    const now = Date.now();
    clicks.current = now - last.current < 500 ? clicks.current + 1 : 1;
    last.current = now;
    if (clicks.current >= 3 && getDevelopers().length > 0) {
      clicks.current = 0;
      setOpen(true);
    }
  };

  return (
    <>
      <button type="button" onClick={onClick} className="cursor-default select-none text-left">
        © {new Date().getFullYear()} PT Jaxer Teknologi Indonesia
      </button>
      {open && <DevCredits onClose={close} />}
    </>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-14 md:grid-cols-12">
          <div className="col-span-2 md:col-span-3">
            <Link href="/#home" aria-label="Back to top" title="Back to top" className="inline-block transition-opacity hover:opacity-80">
              <img src="/img/jti.png" alt="Jaxer Teknologi Indonesia" className="h-10 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-5 max-w-[16rem] text-sm leading-relaxed text-white/60">
              IT hardware, software, and digital platforms, designed and built in Indonesia.
            </p>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="font-mono text-xs text-white/60">Navigate</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:gap-x-3 lg:gap-x-6 text-sm">
              {nav.map((l) => (
                <li key={l.name}>
                  <Link href={l.href} className="link-line">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="font-mono text-xs text-white/60">Our brands</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 md:gap-x-3 lg:gap-x-6 text-sm">
              {brands.map((b) => (
                <li key={b.name}>
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="link-line whitespace-nowrap">
                    {b.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <p className="font-mono text-xs text-white/60">Office</p>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed">
              <p>
                Jl. Cempaka Putih Tengah XVII No. F33
                <br />
                Jakarta Pusat 10510
              </p>
              <p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jaxer+Indonesia+Cempaka+Putih"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-white"
                >
                  Open in Google Maps ↗
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 font-mono text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <CopyrightButton />
          <span className="flex items-center gap-2">
            <span className="dot-live" />
            Jakarta <JakartaClock /> WIB
          </span>
        </div>
      </div>
    </footer>
  );
}
