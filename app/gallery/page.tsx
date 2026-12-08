"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Lightbox from "@/components/Lightbox";
import { galleryItems } from "@/lib/gallery";

export default function GalleryPage() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="bg-white pt-[72px]">
        <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <Link href="/" className="block w-fit text-sm text-muted transition-colors hover:text-brand">
            ← Back to home
          </Link>
          <p className="eyebrow mt-10 flex">Gallery</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.025em] text-ink md:text-6xl">Our work in action</h1>
          <p className="mt-4 max-w-xl text-muted">
            Documentation of our activities with partners across Indonesia.
          </p>

          <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, i) => (
              <button key={item.src + i} type="button" onClick={() => setActive(i)} className="group flex flex-col text-left">
                <div className="aspect-[4/3] w-full clip-corner overflow-hidden bg-sky">
                  <img
                    src={encodeURI(item.src)}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h2 className="mt-4 font-medium text-ink">{item.title}</h2>
                <p className="mt-1 text-sm text-muted">{item.desc}</p>
              </button>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <Lightbox items={galleryItems} index={active} onChange={setActive} />
    </>
  );
}
