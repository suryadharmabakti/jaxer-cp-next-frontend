import Link from "next/link";
import { galleryItems } from "@/lib/gallery";
import RotatingWord from "./RotatingWord";
import ParticleLogo from "./ParticleLogo";

export default function Hero() {
  const strip = [...galleryItems, ...galleryItems];

  return (
    <>
    <section id="home" className="flex flex-col overflow-hidden bg-white pt-[72px] md:min-h-svh">
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 py-12 md:grid-cols-12 md:gap-8 md:py-10">
        <div className="md:col-span-7">
          <h1 className="mt-6 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ink md:text-[3.25rem] lg:text-[4.5rem] xl:text-[5rem]">
            We make technology
            <br />
            that <RotatingWord words={["people", "businesses", "teams", "Indonesia"]} />
            <br />
            can actually use.
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            IT hardware, software, and digital platforms, designed and built in
            Indonesia, with a team that stays with you after launch.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#portfolio" className="btn btn-primary">
              See what we build <span className="arrow">→</span>
            </a>
            <a href="#contact" className="text-sm font-semibold text-ink underline decoration-brand/30 decoration-2 underline-offset-8 transition-colors hover:decoration-brand">
              Get in touch
            </a>
          </div>
        </div>

        <div className="order-first flex justify-center md:order-none md:col-span-5 md:justify-end">
          <figure className="w-full max-w-[320px] md:max-w-[500px]">
            <ParticleLogo />
            <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 font-mono text-[11px] text-muted">
              <span className="hidden lg:inline">↖ move your cursor over the mark</span>
              <span className="lg:hidden">PT Jaxer Teknologi Indonesia</span>
              <span>6.17°S · 106.86°E</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

      {/* Photo strip of real activities */}
      <div className="overflow-hidden bg-white pb-16 pt-4">
        <div className="mx-auto mb-4 flex max-w-6xl items-baseline justify-between px-6 text-sm">
          <span className="eyebrow">Our work in action</span>
          <Link href="/gallery" className="font-semibold text-ink hover:text-brand">
            All photos →
          </Link>
        </div>
        <div className="relative">
          <div className="marquee flex w-max gap-4 pl-4">
            {strip.map((item, i) => (
              <Link
                key={i}
                href="/gallery"
                aria-hidden={i >= galleryItems.length}
                tabIndex={i >= galleryItems.length ? -1 : 0}
                className="group relative block h-56 w-80 shrink-0 overflow-hidden clip-corner md:h-72 md:w-[26rem]"
              >
                <img
                  src={encodeURI(item.src)}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-xs font-medium text-ink opacity-0 transition-opacity group-hover:opacity-100">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
