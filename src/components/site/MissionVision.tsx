import { Target, Eye, Scale, TrendingUp, Star } from "lucide-react";
import { CORE_VALUES } from "./data";
import { Reveal, SectionHeading } from "./reveal";

const VALUE_ICONS = [Scale, TrendingUp, Star];

export function MissionVision() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading title="Mission, Vision &" highlight="Core Values" center />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[
            {
              icon: Target,
              title: "Our Mission",
              body: "To deliver competitive, high-quality HR consultancy and build long-term client relationships grounded in a genuine understanding of evolving business needs.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              body: "To be a responsive provider of quality HR management and business solutions - growing through diversified services and wider geographic reach at affordable, fair pricing.",
            },
          ].map(({ icon: Icon, title, body }, index) => (
            <Reveal key={title} delay={index * 100}>
              <article className="h-full rounded-xl border border-border bg-surface p-8 transition-shadow hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-primary">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold tracking-wide uppercase">{title}</h3>
                <p className="mt-3 leading-relaxed">{body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {CORE_VALUES.map((value, index) => {
            const Icon = VALUE_ICONS[index] ?? Star;
            return (
              <Reveal key={value.title} delay={index * 100}>
                <article className="h-full rounded-xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-background shadow-card">
                    <Icon className="h-5 w-5 text-primary" />
                  </span>
                  <h4 className="mt-5 text-base font-extrabold tracking-wide text-primary uppercase">
                    {value.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed">{value.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
