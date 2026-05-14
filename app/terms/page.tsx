import type { Metadata } from "next";

import { GoldDivider } from "@/components/ui/GoldDivider";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms of use for the ${company.name} marketing website.`,
};

export default function TermsPage() {
  return (
    <div className="bg-background pb-24 pt-[7.85rem] text-foreground md:pb-36">
      <div className="mx-auto w-full max-w-3xl space-y-12 px-6 md:px-12">
        <header className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Legal</p>
          <h1 className="font-serif text-[clamp(2.4rem,4vw,3.2rem)]">Terms of use</h1>
          <p className="text-sm text-muted">Last updated: 14 May 2026</p>
        </header>

        <GoldDivider />

        <div className="space-y-10 text-muted">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Acceptance</h2>
            <p>
              By accessing this website operated by {company.name}, you agree to these terms. If you disagree, please
              discontinue use of this site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Informational purpose</h2>
            <p>
              Floor plans, artist impressions, timelines, possession windows, specifications, amenities, pricing
              summaries, or availability statements presented here are illustrative and subject to refinement through
              MahaRERA filings, sanctioned drawings, allotment letters, or formal agreements executed at the point of
              booking.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">No offer</h2>
            <p>
              Nothing on this website constitutes legal, taxation, lending, securities, or investment advice. Interested
              parties must validate every material fact independently with authorised representatives and regulators.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Intellectual property</h2>
            <p>
              Logos, copy, cinematography, renderings, and interface design are proprietary unless otherwise credited.
              Redistribution, scraping, framing, mirroring, or commercial reuse without permission is prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, {company.shortName}, its promoters, advisors, licensors, vendors,
              and affiliates shall not be liable for incidental, consequential, punitive, exemplary, indirect, special,
              lost profits, or similar damages allegedly arising out of reliance on digital materials irrespective of whether
              we were apprised of the possibility of such losses.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Links</h2>
            <p>
              Third-party integrations (mapping tools, lenders, allied consultants) retain their respective policies.
              Inclusion of outbound links does not imply endorsement absent an explicit written acknowledgement.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Governing law</h2>
            <p>
              These terms shall be construed under the laws of India. Courts at Mumbai/Navi Mumbai shall have exclusive
              jurisdiction over disputes to the fullest extent permissible.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Contact</h2>
            <p>
              For clarifications pertaining to legal notices reach us at{" "}
              <a className="text-accent-gold underline underline-offset-4 hover:text-accent-gold/85" href={`mailto:${company.email}`}>
                {company.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
