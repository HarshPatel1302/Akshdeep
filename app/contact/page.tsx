import type { Metadata } from "next";

import { ContactLeadForm } from "@/components/contact/ContactLeadForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact",
  description: `Speak with ${company.name} — site visits in Navi Mumbai, project briefings, and MahaRERA guidance.`,
};

const MAP_EMBED_QUERY = encodeURIComponent(
  `${company.address.line1}, ${company.address.line3}, ${company.address.city} ${company.address.pincode}`,
);

export default function ContactPage() {
  return (
    <div className="bg-background pb-24 pt-[7.85rem] text-foreground md:pb-36">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 md:gap-24 md:px-12">
        <header className="max-w-3xl space-y-6">
          <Eyebrow>Concierge Desk</Eyebrow>
          <h1 className="font-serif text-[clamp(2.6rem,5vw,4rem)] tracking-tight">Plan your visit.</h1>
          <p className="text-lg text-muted lg:text-xl">
            Share a timeline, preferred configuration, or financing milestones. We acknowledge every enquiry within two
            working days.
          </p>
        </header>

        <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-24">
          <section aria-labelledby="contact-form-heading">
            <h2 className="sr-only" id="contact-form-heading">
              Lead form
            </h2>

            <div className="max-w-xl">
              <ContactLeadForm />
            </div>
          </section>

          <aside className="space-y-10">
            <div>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                Visiting office
              </h2>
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
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Phone</h3>
              <ul className="mt-4 space-y-2">
                {company.phones.map((phone) => (
                  <li key={phone}>
                    <a className="text-lg text-foreground underline-offset-4 hover:underline" href={`tel:${phone.replace(/\s+/g, "")}`}>
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Email</h3>
              <a className="mt-4 inline-block text-lg text-foreground underline-offset-4 hover:underline" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Hours</h3>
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
                Locate us in Sector 7, Kharghar — concierge will share parking notes before your arrival.
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
