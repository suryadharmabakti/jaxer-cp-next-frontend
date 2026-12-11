"use client";

import { useEffect, useRef, useState } from "react";

const text =
  "We believe good technology should feel invisible. It should be dependable, affordable, and built close to the people who use it. That is why we design and make it here, in Indonesia.";

/** Words light up one by one as the section scrolls through the viewport. */
export default function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      setProgress(reduced ? 1 : Math.max(0, Math.min(1, p)));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div ref={ref} className="mx-auto max-w-5xl px-6">
        <p className="eyebrow">Our belief</p>
        <p className="mt-8 text-3xl font-semibold leading-[1.25] tracking-[-0.015em] md:text-[2.75rem] lg:text-[3.25rem]">
          {words.map((w, i) => {
            const on = progress * words.length > i;
            const key = /Indonesia/.test(w);
            return (
              <span
                key={i}
                className={`transition-colors duration-300 ${on ? (key ? "text-brand" : "text-ink") : "text-ink/15"}`}
              >
                {w}{" "}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
