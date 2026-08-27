import chairman from "@/assets/chairman.jpg";
import { Reveal } from "./reveal";

export function Chairman() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 lg:py-28">
      <div className="blob -left-24 top-1/4 h-72 w-72 bg-primary/20" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Reveal className="mx-auto">
          <img
            src={chairman}
            alt="Raj Kumar Shrestha, Chairman of Takura Overseas"
            loading="lazy"
            width={800}
            height={800}
            className="h-56 w-56 rounded-full object-cover ring-4 ring-primary ring-offset-4 ring-offset-ink sm:h-64 sm:w-64"
          />
        </Reveal>

        <Reveal delay={100}>
          <h2 className="heading-caps rule-red text-3xl text-ink-foreground sm:text-4xl">
            Chairman's <span className="text-primary">Message</span>
          </h2>
          <div className="mt-6 space-y-4 text-white/75">
            <p className="leading-relaxed">
              Welcome to Takura Overseas. Before founding this company, I spent eighteen years
              leading Lucky HR Solution Pvt. Ltd. - years that taught me that recruitment is never
              only about filling a vacancy. It is about a family's future and an employer's trust.
            </p>
            <p className="leading-relaxed">
              We built Takura on ethical recruitment: honest counselling, transparent costs,
              verified documentation and a strict no-exploitation policy. Our teams place Nepali
              talent across hospitality, construction, engineering, healthcare, manufacturing,
              security, IT, sales and administration with employers who value people.
            </p>
            <p className="leading-relaxed">
              Whether you are an employer building a dependable workforce or a candidate seeking a
              better future abroad, you will find a partner here who keeps their word.
            </p>
          </div>
          <div className="mt-8 border-t border-white/15 pt-5">
            <p className="text-lg font-bold text-ink-foreground">Raj Kumar Shrestha</p>
            <p className="text-xs tracking-[0.25em] text-primary uppercase">Chairman</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
