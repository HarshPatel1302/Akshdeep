import type { Metadata } from "next";

import { GoldDivider } from "@/components/ui/GoldDivider";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${company.name} collects, uses, and protects information on this website.`,
};

export default function PrivacyPage() {
  return (
    <div className="bg-background pb-24 pt-[7.85rem] text-foreground md:pb-36">
      <div className="mx-auto w-full max-w-3xl space-y-12 px-6 md:px-12">
        <header className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">Legal</p>
          <h1 className="font-serif text-[clamp(2.4rem,4vw,3.2rem)]">Privacy policy</h1>
          <p className="text-sm text-muted">Last updated: 14 May 2026</p>
        </header>

        <GoldDivider />

        <div className="space-y-10 text-muted">
          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Overview</h2>
            <p>
              {company.name} respects your privacy. This policy explains what we may collect when you use{" "}
              <span className="text-foreground">akshdeepbuilders.in</span> (or successor domains), why we collect it,
              and how you can reach us with questions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Information you provide</h2>
            <p>
              When you submit enquiries through our forms, we store the details you enter — such as name, email address,
              phone number, selected project interest, and your message — so our sales concierge can respond. We do
              not sell this information to unrelated third parties.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Technical data</h2>
            <p>
              Like most websites, our hosting and analytics tooling may automatically log approximate location, browser
              type, device identifiers, and pages viewed. We use these signals only to maintain security, diagnose
              issues, and understand aggregate traffic trends.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Cookies &amp; local storage</h2>
            <p>
              We may use cookies or browser storage for theme preference, introductory loader state, or smooth-scroll
              performance. You can clear cookies through your browser settings at any time; some experiential features
              may reset as a result.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Retention</h2>
            <p>
              Enquiry records are retained only as long as needed to service your request, satisfy regulatory
              obligations, or document a transaction. Aggregated analytics data may be kept in anonymised form.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Your choices</h2>
            <p>
              You may request access, corrections, or deletion of personal enquiry data subject to Indian law by writing
              to{" "}
              <a className="text-accent-gold underline underline-offset-4 hover:text-accent-gold/85" href={`mailto:${company.email}`}>
                {company.email}
              </a>
              . We will verify legitimate requests promptly.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl text-foreground">Updates</h2>
            <p>
              We may revise this notice to reflect regulatory guidance or platform changes. Material updates will be
              posted on this page with a refreshed date stamp.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
