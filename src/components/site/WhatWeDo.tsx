import { Reveal, SectionHeading } from "./reveal";

const SERVICES = [
  ["Talent Sourcing", "Verified candidates matched to the role, trade and destination."],
  ["Assessment & Screening", "Document checks, interviews and practical trade testing."],
  ["HR & Placement Support", "Compliant processing, orientation and mobilisation support."],
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            title="What We"
            highlight="Do?"
            subtitle="End-to-end recruitment expertise: talent sourcing, tracking high performers, headhunting, assessment services and full HR/placement outsourcing - for startups scaling their first teams through to established organisations mobilising hundreds of workers."
          />
        </Reveal>

        <Reveal delay={100} className="mt-14">
          <div className="grid gap-5 md:grid-cols-3">
            {SERVICES.map(([title, detail], index) => (
              <article key={title} className="border-t-4 border-primary bg-background p-6 shadow-card">
                <span className="text-sm font-extrabold text-primary">0{index + 1}</span>
                <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{detail}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
