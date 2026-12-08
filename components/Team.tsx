import Heading from "./Heading";
import Reveal from "./Reveal";

const team = [
  {
    name: "Ansari Kadir",
    role: "Chief Executive Officer",
    photo: "/img/pict.png",
    desc: "Sets the direction of the company, with more than 20 years in technology.",
  },
  {
    name: "Fuad Pratama",
    role: "GM, Business Development",
    photo: "/img/fuad pratama.png",
    desc: "Leads product development and the partnerships that take it to market.",
  },
  {
    name: "Fatma Abdullah",
    role: "Chief Financial Officer",
    photo: "/img/fatma.jpeg",
    desc: "Keeps the finances healthy so the company can keep growing.",
  },
];

export default function Team() {
  return (
    <section id="team" className="pb-24 pt-8 md:pb-32 md:pt-12">
      <div className="mx-auto max-w-6xl px-6">
        <Heading eyebrow="04 / Leadership" title="The people in charge." />

        <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:grid-cols-3">
          {team.map((p, i) => (
            <Reveal as="article" key={p.name} delay={i * 100} className={i === 1 ? "md:mt-20" : ""}>
              <div className="clip-corner group relative aspect-[4/5] overflow-hidden bg-sky">
                <img
                  src={encodeURI(p.photo)}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition md:grayscale duration-700 group-hover:scale-[1.04] group-hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 hidden translate-y-full bg-brand p-5 text-sm leading-relaxed text-white transition-transform duration-500 group-hover:translate-y-0 md:block">
                  {p.desc}
                </div>
                <span className="absolute left-4 top-4 bg-white px-2 py-0.5 font-mono text-[11px] text-ink">0{i + 1}</span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-line pb-4">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-right font-mono text-xs text-brand">{p.role}</p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted md:hidden">{p.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
