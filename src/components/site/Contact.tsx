import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Globe, MessageCircle, ShieldCheck } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { CONTACT } from "./data";
import { Reveal, SectionHeading } from "./reveal";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
  message: z.string().trim().min(10, "Tell us a little more about your requirement").max(1000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const FIELD_CLASS =
  "w-full rounded-md border border-border bg-background px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-primary";

export function Contact({ mode = "contact" }: { mode?: "contact" | "hire" }) {
  const isHirePage = mode === "hire";

  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const result = schema.safeParse(data);

    if (!result.success) {
      const next: Errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    form.reset();
    toast.success("Thank you - your enquiry has been recorded. Our team will respond shortly.");
  };

  return (
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto text-center">
          <SectionHeading
            title={isHirePage ? "Hire" : "Get in"}
            highlight={isHirePage ? "Talent" : "Touch"}
            center
            subtitle={
              isHirePage
                ? "Share your manpower requirement and our recruitment team will build a tailored hiring plan."
                : "Visit our office or reach out directly. Our team is ready to help with your next step."
            }
          />
        </Reveal>

        <div className={`mt-14 ${isHirePage ? "grid gap-10 lg:grid-cols-2" : "mx-auto max-w-4xl"}`}>
          {isHirePage ? (
            <Reveal>
              <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs font-semibold tracking-wide text-ink uppercase">
                  Full Name
                </label>
                <input id="name" name="name" maxLength={100} className={FIELD_CLASS} />
                {errors.name ? <p className="mt-1 text-xs text-primary">{errors.name}</p> : null}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-xs font-semibold tracking-wide text-ink uppercase">
                    Email
                  </label>
                  <input id="email" name="email" type="email" maxLength={255} className={FIELD_CLASS} />
                  {errors.email ? <p className="mt-1 text-xs text-primary">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-xs font-semibold tracking-wide text-ink uppercase">
                    Phone
                  </label>
                  <input id="phone" name="phone" type="tel" maxLength={30} className={FIELD_CLASS} />
                  {errors.phone ? <p className="mt-1 text-xs text-primary">{errors.phone}</p> : null}
                </div>
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-semibold tracking-wide text-ink uppercase">
                  Message / Requirement
                </label>
                <textarea id="message" name="message" rows={5} maxLength={1000} className={FIELD_CLASS} />
                {errors.message ? <p className="mt-1 text-xs text-primary">{errors.message}</p> : null}
              </div>
              <button
                type="submit"
                className="rounded-full bg-primary px-8 py-3.5 text-sm font-bold tracking-wide text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                Submit Enquiry
              </button>
              </form>
            </Reveal>
          ) : null}

          <Reveal delay={isHirePage ? 120 : 0} className="space-y-4">
            <InfoCard icon={MapPin} title="Head Office">
              {CONTACT.address}
            </InfoCard>
            <InfoCard icon={Phone} title="Telephone">
              <a href={`tel:${CONTACT.phones[0]?.replace(/\s/g, "")}`} className="hover:text-primary">
                {CONTACT.phones[0]}
              </a>{" "}
              |{" "}
              <a href={`tel:${CONTACT.phones[1]?.replace(/\s/g, "")}`} className="hover:text-primary">
                {CONTACT.phones[1]}
              </a>
            </InfoCard>
            <InfoCard icon={MessageCircle} title="Mobile / WhatsApp">
              <a href={CONTACT.whatsappHref} target="_blank" rel="noreferrer" className="hover:text-primary">
                {CONTACT.whatsapp}
              </a>
            </InfoCard>
            <InfoCard icon={Mail} title="Email">
              <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">
                {CONTACT.email}
              </a>
            </InfoCard>
            <InfoCard icon={Globe} title="Website">
              {CONTACT.website}
            </InfoCard>
            <InfoCard icon={ShieldCheck} title="Govt. Licence No.">
              {CONTACT.licence}
            </InfoCard>

            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <iframe
                title="Takura Overseas office location in Talchhikhel, Lalitpur"
                src="https://www.google.com/maps?q=Talchhikhel-15%2C%20Lalitpur%2C%20Nepal&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
              <a
                href={CONTACT.mapHref}
                target="_blank"
                rel="noreferrer"
                className="block border-t border-border px-5 py-4 text-center text-sm font-bold tracking-wide text-primary uppercase hover:bg-primary hover:text-primary-foreground"
              >
                Open Location in Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof MapPin;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary">
        <Icon className="h-5 w-5 text-primary-foreground" />
      </span>
      <div className="min-w-0">
        <p className="text-xs font-semibold tracking-[0.18em] text-ink uppercase">{title}</p>
        <p className="mt-1 text-sm break-words">{children}</p>
      </div>
    </div>
  );
}
