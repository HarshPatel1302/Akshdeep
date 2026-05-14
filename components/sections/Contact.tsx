import { ContactLeadForm } from "@/components/contact/ContactLeadForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { company } from "@/data/company";

const MAP_EMBED_QUERY = encodeURIComponent(
  `${company.address.line1}, ${company.address.line3}, ${company.address.city} ${company.address.pincode}`,
);

export function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-border/35 bg-background py-16 text-foreground md:py-32"
      id="contact"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 md:gap-20 md:px-12">
        <Reveal stagger as="header" className="max-w-3xl space-y-5">
          <RevealItem>
            <Eyebrow>10 — Contact</Eyebrow>
          </RevealItem>
          <RevealHeading
            as="h2"
            className="font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-tight tracking-tight"
            id="contact-heading"
            text="Tell us what you are looking for."
          />
          <RevealItem>
            <GoldDivider />
          </RevealItem>
          <RevealItem>
            <p className="text-lg text-muted lg:text-xl">
              We will get back to you the same day. Share a preferred home size, budget, or
              visit time and we will reply with the next steps.
            </p>
          </RevealItem>
        </Reveal>

        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-20">
          <div aria-labelledby="contact-form-heading">
            <h3 className="sr-only" id="contact-form-heading">
              Lead form
            </h3>
            <div className="max-w-xl">
              <ContactLeadForm />
            </div>
          </div>

          <aside className="space-y-10">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                Office
              </h3>
              <GoldDivider className="my-6" />
              <address className="not-italic text-muted">
                {[company.address.line1, company.address.line2, company.address.line3].join(", ")}
                <br />
                {company.address.city}, {company.address.state} {company.address.pincode}
                <br />
                {company.address.country}
              </address>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                Phone
              </h3>
              <ul className="mt-4 space-y-2">
                {company.phones.map((phone) => (
                  <li key={phone}>
                    <a
                      className="text-lg text-foreground underline-offset-4 hover:underline"
                      href={`tel:${phone.replace(/\s+/g, "")}`}
                    >
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                Email
              </h3>
              <a
                className="mt-4 inline-block text-lg text-foreground underline-offset-4 hover:underline"
                href={`mailto:${company.email}`}
              >
                {company.email}
              </a>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                Hours
              </h3>
              <p className="mt-4 text-muted">{company.hours}</p>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-border/50 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <iframe
                allowFullScreen
                className="aspect-[16/11] min-h-[280px] w-full grayscale-[35%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${MAP_EMBED_QUERY}&z=16&output=embed`}
                title={`Map directions to ${company.shortName}`}
              />
              <div className="border-t border-border/40 px-6 py-4 text-[11px] text-muted">
                We are in Sector 7, Kharghar. We will share parking notes before your visit.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
