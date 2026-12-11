import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  light?: boolean;
};

/** Shared section header: chevron eyebrow, title left, optional intro right. */
export default function Heading({ eyebrow, title, intro, light }: Props) {
  return (
    <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>
        <h2
          className={`mt-5 text-3xl font-semibold leading-[1.1] tracking-[-0.015em] md:text-4xl lg:text-5xl ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </div>
      {intro && (
        <p className={`md:col-span-4 md:col-start-9 ${light ? "text-white/70" : "text-muted"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
