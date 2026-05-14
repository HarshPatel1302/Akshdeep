import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { RevealText } from "@/components/ui/RevealText";
import { company } from "@/data/company";

export const metadata: Metadata = {
  title: "About Akshdeep",
  description: "Founded in Navi Mumbai, Akshdeep Builder & Developer upholds ceremonial handovers with transparent construction intelligence.",
};

const MILESTONES = [
  { year: 2003, copy: `${company.shortName} is founded—disciplined groundwork for plotted land acquisition begins.` },

  {

    year: 2008,
    copy: "First marquee completion ushers landscaped mid-rise apartments with ceremonial handovers—a template for forthcoming launches.",
  },

  {

    year: 2015,
    copy: "Delivery cadence widens beyond Kharghar into Panvel and Taloja with mixed-use footprints and commuter-first planning.",
  },

  {

    year: 2020,
    copy: "MahaRERA compliance hardens escrow discipline; digital dossiers empower buyers remotely during global slowdowns.",

  },

  {

    year: 2026,
    copy: "Expanded township portfolio nearing 1 million sq.ft. programmed with club-led amenities and greener mobility links.",
  },

] as const;

export default function AboutPage() {
  return (
    <article className="bg-background pb-16 pt-[8.5rem] text-foreground md:pb-32 md:pt-[9.5rem]">
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <Eyebrow>About</Eyebrow>

        <RevealText className="mt-6 max-w-4xl font-serif text-[clamp(2.65rem,4vw,4.4rem)] leading-tight tracking-tight">
          Guided by stewardship, sculpted for Indian families upgrading their skylines respectfully.

        </RevealText>

        <GoldDivider className="my-10" />

        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)]">
          <div className="space-y-6 text-muted">
            <p>
              {`${company.director}`} envisioned {company.name.toLowerCase()} as a practice where leadership stayed close to scaffolding—reviews don&apos;t stagnate inside boardrooms, they circulate on-site logs.
              Every elevation is stress-tested digitally first, rehearsed acoustically second, photographed obsessively thereafter.
            </p>

            <p>
              We hire slowly, incentivise responsibly, and keep allied workshops answerable weekly. Transparency is choreographed—from variation logs to allotment letters—with zero euphemisms tucked in annexures.
              That&apos;s why Navi Mumbai families treat our towers as heirloom addresses, not transitory spreadsheets.
            </p>
          </div>

          <div className="relative aspect-[16/17] overflow-hidden rounded-[32px] border border-accent-gold/35 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
            <Image
              priority
              alt="Akshdeep project facade detail"
              className="object-cover"
              decoding="sync"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"

              src="/projects/heritage-heights.jpg"


            />

            <div className="absolute inset-x-6 bottom-8 rounded-[20px] border border-accent-gold/35 bg-black/72 px-5 py-4 text-[11px] uppercase tracking-[0.28em] text-muted backdrop-blur-lg">
              {company.director} · {company.directorRole}


            </div>
          </div>
        </div>

        <section aria-labelledby="values-heading" className="mt-24 space-y-8">
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-tight" id="values-heading">
            Operational values
          </h2>


          <ul className="grid gap-5 md:grid-cols-2">
            {[

              "Community intelligence precedes cranes—listening tours shape amenity palettes months before excavation.",

              "Contractors graded weekly; snag hunts choreographed fortnightly—with residents invited on final walk-throughs.",

              "Environmental empathy—native planting palettes, rainwater capture, commuter-first parking stacks.",


              "Documented kindness—literally. Every allotment letter echoes what was verbally promised onsite.",



            ].map((sentence) => (

              <li className="rounded-3xl border border-border/55 bg-black/42 px-6 py-5 text-muted" key={sentence}>
                {sentence}
              </li>

            ))}
          </ul>
        </section>

        <section aria-labelledby="timeline-heading" className="relative mt-24 space-y-10 border-t border-border/55 pt-20">
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)]" id="timeline-heading">
            Milestones
          </h2>



          <ol className="space-y-8 border-l border-accent-gold/35 pl-8">
            {MILESTONES.map((step) => (

              <li className="space-y-3" key={step.year}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-gold">

                  {step.year}

                </p>

                <p className="text-muted">{step.copy}</p>
              </li>

            ))}
          </ol>



        </section>




        <div className="mt-20">

          <Link className="text-[13px] font-semibold uppercase tracking-[0.28em] text-accent-gold" href="/contact">
            Discuss a partnership →



          </Link>

        </div>

      </div>

    </article>

  );


}
