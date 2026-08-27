import { SISTER_CONCERNS } from "./data";
import { Reveal, SectionHeading } from "./reveal";

export function SisterConcerns() {
  return (
    <section id="sister-concerns" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            title="Our Sister"
            highlight="Concerns"
            center
            subtitle="The hospitality and lifestyle brands operated by the Takura group across Kathmandu Valley."
          />
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SISTER_CONCERNS.map((brand, index) => (
            <Reveal as="li" key={brand.name} delay={Math.min(index, 3) * 90}>
              <article className="h-full rounded-xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-primary text-base font-extrabold tracking-wide text-primary-foreground">
                  {brand.initials}
                </span>
                <h3 className="mt-5 text-base font-extrabold tracking-wide text-primary uppercase">
                  {brand.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed">{brand.body}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
