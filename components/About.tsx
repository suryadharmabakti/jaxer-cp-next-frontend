import Reveal from "./Reveal";
import CountUp from "./CountUp";
import Parallax from "./Parallax";

const stats = [
  { to: 4, suffix: "+", label: "Years building" },
  { to: 99, suffix: "+", label: "Projects shipped" },
  { to: 99, suffix: "+", label: "Clients served" },
  { to: 10, suffix: "+", label: "People on the team" },
];

const mission = [
  "Provide IT solutions that are reliable and affordable.",
  "Support Indonesia’s digital transformation with local technology.",
  "Help organisations work better through dependable, well-designed technology.",
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Reveal>
              <div className="clip-corner overflow-hidden">
                <Parallax speed={-0.06}>
                  <img
                    src="/img/mal.jpeg"
                    alt="Opening Qrupi Malang"
                    className="aspect-[4/5] w-full scale-110 object-cover"
                  />
                </Parallax>
              </div>
            </Reveal>
            <Parallax speed={0.14} className="absolute -bottom-12 -right-4 hidden w-56 md:block lg:w-72">
              <img
                src="/img/malang.webp"
                alt="Training of Trainers in Malang"
                className="aspect-[4/3] w-full border-[6px] border-white object-cover shadow-[0_30px_60px_-20px_rgb(18_19_26/0.35)]"
              />
            </Parallax>
            <span className="absolute left-4 top-4 bg-white px-2.5 py-1 font-mono text-[11px] text-ink">
              Malang, East Java
            </span>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="eyebrow">02 / About</p>
              <h2 className="mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.015em] md:text-4xl lg:text-5xl">
                Technology built in Indonesia, for Indonesia.
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                PT Jaxer Teknologi Indonesia is an ICT company. We produce IT
                hardware and develop digital systems, designed locally so they
                fit the way organisations here actually work.
              </p>
            </Reveal>
            <Reveal delay={150}>
              <div className="mt-10 border-l-2 border-brand pl-5">
                <p className="font-mono text-xs text-muted">Vision</p>
                <p className="mt-1 text-xl font-semibold">Empowering Indonesia&apos;s digital future.</p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-28 grid grid-cols-2 border-y border-line md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-8 ${i % 2 ? "border-l border-line pl-6" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${
                i === 2 ? "md:border-l md:pl-6" : ""
              }`}
            >
              <p className="text-5xl font-semibold tracking-[-0.025em] text-ink md:text-6xl">
                <CountUp to={s.to} />
                <span className="text-brand">{s.suffix}</span>
              </p>
              <p className="mt-2 font-mono text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>

        <div className="mt-20 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Mission</p>
          </Reveal>
          <ol className="md:col-span-8">
            {mission.map((m, i) => (
              <Reveal as="li" key={m} delay={i * 80} className="flex gap-6 border-b border-line py-5 first:pt-0 last:border-b-0">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <span className="text-lg">{m}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
