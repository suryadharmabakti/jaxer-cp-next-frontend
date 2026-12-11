"use client";

import { useState } from "react";
import Heading from "./Heading";
import Reveal from "./Reveal";

const services = [
  {
    title: "IT Hardware",
    desc: "Devices designed and assembled in Indonesia, built to last and priced for scale.",
    points: ["Hardware production", "Device configuration", "After-sales service"],
    art: (
      <>
        <rect x="40" y="50" width="160" height="100" rx="4" />
        <path d="M20 170h200M100 150v20M140 150v20" />
        <path d="M60 75h60M60 95h90M60 115h40" opacity={0.5} />
      </>
    ),
  },
  {
    title: "Software & Platforms",
    desc: "Web and mobile platforms that connect people, data, and day-to-day work.",
    points: ["Web & mobile apps", "Dashboards", "Integrations"],
    art: <path d="M80 70l-40 40 40 40M160 70l40 40-40 40M135 50l-30 120" />,
  },
  {
    title: "Digital Transformation",
    desc: "From first workshop to rollout and training, we stay until the system runs on its own.",
    points: ["Consulting", "Implementation", "Training & support"],
    art: (
      <>
        <path d="M30 160l55-55 40 40 85-85" />
        <path d="M160 60h50v50" />
        <circle cx="85" cy="105" r="5" />
        <circle cx="125" cy="145" r="5" />
      </>
    ),
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const s = services[active];

  return (
    <section id="services" className="border-t border-line py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Heading
          eyebrow="01 / Services"
          title={<>From the <span className="text-brand">device</span> to the <span className="text-brand">dashboard</span>.</>}
          intro="One partner for the hardware, the software, and the work of making them fit together."
        />

        <Reveal className="mt-16 grid gap-10 md:grid-cols-12">
          <ul className="border-t border-line md:col-span-6">
            {services.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.title} className="border-b border-line">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className="group flex w-full items-baseline gap-6 py-7 text-left"
                  >
                    <span className={`font-mono text-xs transition-colors ${on ? "text-brand" : "text-muted"}`}>0{i + 1}</span>
                    <span
                      className={`flex-1 text-2xl font-semibold tracking-[-0.015em] transition-all duration-500 md:text-2xl lg:text-4xl ${
                        on ? "translate-x-2 text-ink" : "text-ink/55 group-hover:text-ink/80"
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className={`text-brand transition-all duration-500 ${on ? "opacity-100" : "-translate-x-2 opacity-0"}`}>→</span>
                  </button>
                  <div className={`grid transition-all duration-500 md:hidden ${on ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
                      <ul className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                        {item.points.map((p) => (
                          <li key={p} className="border border-brand/20 px-3 py-1.5 text-brand">
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="clip-corner relative hidden overflow-hidden bg-sky p-10 md:col-span-5 md:col-start-8 md:block">
            <div key={active} className="word-in">
              <svg
                viewBox="0 0 240 200"
                className="draw h-44 w-full text-brand"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {s.art}
              </svg>
              <p className="mt-8 text-lg leading-relaxed text-ink">{s.desc}</p>
              <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
                {s.points.map((p) => (
                  <li key={p} className="border border-brand/20 bg-white px-3 py-1.5 text-brand">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
