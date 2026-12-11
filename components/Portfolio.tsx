import Heading from "./Heading";
import Reveal from "./Reveal";

type Brand = {
  name: string;
  logo: string;
  /** Logo width in px, tuned so every mark has roughly the same visual weight. */
  logoWidth: number;
  kind: string;
  desc: string;
  url: string;
  domain: string;
};

const brands: Brand[] = [
  {
    name: "QRUPI",
    logo: "/img/qrupi-logo.png",
    logoWidth: 144,
    kind: "Education platform",
    desc: "Connects schools, teachers, and parents in one place: lessons, communication, and reports.",
    url: "https://qrupi.academy/",
    domain: "qrupi.academy",
  },
  {
    name: "MDN Tech",
    logo: "/img/mdn-logo.png",
    logoWidth: 144,
    kind: "Hardware & integration",
    desc: "Enterprise software and hardware integration for organisations that need it to just work.",
    url: "https://mdnindonesia.co.id/",
    domain: "mdnindonesia.co.id",
  },
  {
    name: "JAHRIS",
    logo: "/img/jahris-logo.png",
    logoWidth: 176,
    kind: "HR platform",
    desc: "HR and people management in one system: employee data, attendance, and payroll.",
    url: "https://jahris.id/",
    domain: "jahris.id",
  },
  {
    name: "Jaxlab",
    logo: "/img/jaxlab-blue.png",
    logoWidth: 204,
    kind: "Consumer goods",
    desc: "Premium olive oil and gourmet food, bringing international quality to Indonesian kitchens.",
    url: "https://jaxlabofficial.id/",
    domain: "jaxlabofficial.id",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Heading
          eyebrow="03 / Portfolio"
          title="Four brands, one team behind them."
          intro="Each one started from a real problem we wanted to solve."
        />

        <ul className="mt-16 border-t border-line">
          {brands.map((b, i) => (
            <Reveal as="li" key={b.name} delay={i * 90} className="border-b border-line">
              <a
                href={b.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative grid items-center gap-5 overflow-hidden px-4 py-8 md:grid-cols-12 md:gap-6 md:px-6 md:py-10"
              >
                {/* blue fill that wipes in from the left on hover */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100"
                />

                <div className="relative flex items-center gap-5 md:col-span-5">
                  <span className="w-6 font-mono text-xs text-muted transition-colors duration-300 group-hover:text-white/60">
                    0{i + 1}
                  </span>
                  <span className="flex h-20 w-56 shrink-0 justify-start items-center transition-transform duration-500 group-hover:-rotate-3 group-hover:scale-105">
                    <img
                      src={b.logo}
                      alt={`${b.name} logo`}
                      style={{ width: b.logoWidth }}
                      className="h-auto max-h-full transition-[filter] duration-300 group-hover:brightness-0 group-hover:invert"
                    />
                  </span>
                </div>

                <div className="relative md:col-span-5">
                  <p className="font-mono text-xs text-brand transition-colors duration-300 group-hover:text-white/70">{b.kind}</p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-white/85">
                    {b.desc}
                  </p>
                </div>

                <div className="relative flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                  <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-white md:hidden">{b.domain}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-brand">
                    ↗
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
