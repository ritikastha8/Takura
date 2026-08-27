import { useEffect, useState } from "react";
import aboutImage from "@/assets/aboutus.jpg";
import { Reveal, SectionHeading, useInView } from "./reveal";

const STATS = [
  { value: 18, suffix: "+", label: "Years Combined Leadership Experience" },
  { value: 8, suffix: "+", label: "Service Sectors Covered" },
  { value: 6, suffix: "", label: "Countries Served" },
  { value: 100, suffix: "+", label: "Global Clients Partnered" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="text-4xl font-extrabold text-primary">
      {display}
      {suffix}
    </span>
  );
}

export function About({ compact = false }: { compact?: boolean }) {
  return (
    <section id="about" className="relative overflow-hidden py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <SectionHeading title="About" highlight="Us" />
          <p className="mt-6 leading-relaxed">
            Takura Overseas Pvt. Ltd. connects vetted Nepali talent with reputable employers across
            the Gulf, Malaysia and beyond, with transparent and compliant recruitment.
          </p>
          {!compact ? (
            <p className="mt-4 leading-relaxed">
              Operating under Government of Nepal Licence No. 1538/078/79, we specialise in
              executive search, headhunting, permanent staffing, HR outsourcing and training. From
              junior technicians to senior management, every placement is supported by documented
              processes and careful candidate assessment.
            </p>
          ) : null}

          <dl className="mt-10 grid grid-cols-2 gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-primary pl-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <Counter value={stat.value} suffix={stat.suffix} />
                  <span className="mt-2 block text-xs leading-snug tracking-wide uppercase">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="relative">
          <div className="blob -right-10 -top-8 h-52 w-52 bg-primary/15" aria-hidden="true" />
          <div className="blob -bottom-10 -left-6 h-40 w-40 bg-ink/10" aria-hidden="true" />
          <img
            src={aboutImage}
            alt="Recruitment consultants meeting a corporate client"
            loading="lazy"
            width={900}
            height={900}
            className="relative aspect-square w-full rounded-full object-cover shadow-lift"
          />
        </Reveal>
      </div>
    </section>
  );
}
