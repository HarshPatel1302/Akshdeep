"use client";

import { motion, useReducedMotion } from "framer-motion";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { company } from "@/data/company";

const HEADLINE = "A Legacy of Trust in Navi Mumbai Real Estate.";

const MILESTONES = [
  { year: "2003", text: `${company.shortName} is founded. Plotted land work begins in Kharghar.` },
  { year: "2008", text: "First mid-rise apartment delivery completed and handed over." },
  { year: "2015", text: "Deliveries widen beyond Kharghar into Panvel and nearby suburbs." },
  { year: "2020", text: "MahaRERA compliance hardens timelines, escrow, and buyer documentation." },
  { year: "2026", text: "Three redevelopment projects underway in Navi Mumbai." },
];

const VALUES = [
  "We listen to the community before we draw the plan.",
  "Our contractors are reviewed weekly and snag walks include the buyer.",
  "We use native plants, rainwater harvesting, and commuter-first parking.",
  "Every allotment letter says exactly what we promised on-site.",
];

export function About() {
  const reduce = useReducedMotion();
  const tokens = HEADLINE.replace(/\.$/, "").split(" ");

  return (
    <section
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-t border-border/35 bg-background py-16 md:py-32"
      id="about"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid gap-14 md:grid-cols-2 md:items-start md:gap-20">
          {/* ── Left: headline + milestone timeline ── */}
          <Reveal stagger className="space-y-10">
            <RevealItem>
              <Eyebrow>01 — About</Eyebrow>
            </RevealItem>
            <RevealItem>
              <GoldDivider />
            </RevealItem>
            <h2
              className="font-serif text-[clamp(2.4rem,4vw,4.2rem)] leading-[1] tracking-tight"
              id="about-heading"
            >
              {!reduce ? (
                tokens.map((word, idx) => (
                  <span
                    className={
                      idx === tokens.length - 1
                        ? "mr-0 inline-block pb-4"
                        : "mr-[0.45ch] inline-block pb-4"
                    }
                    key={`${word}-${idx}`}
                  >
                    <span className="inline-block overflow-hidden">
                      <motion.span
                        className="inline-block"
                        initial={{ y: "120%" }}
                        transition={{
                          duration: 0.8,
                          ease: [0.16, 1, 0.3, 1],
                          delay: idx * 0.04,
                        }}
                        viewport={{ margin: "-6%", once: true }}
                        whileInView={{ y: "0%" }}
                      >
                        {`${word}${idx === tokens.length - 1 ? "." : ""}`}
                      </motion.span>
                    </span>
                  </span>
                ))
              ) : (
                HEADLINE
              )}
            </h2>

            <div className="relative pl-6">
              <div
                aria-hidden
                className="absolute left-0 top-2 h-full w-px bg-border/60"
              />
              <motion.div
                aria-hidden
                className="absolute left-0 top-2 w-[2px] origin-top rounded-full bg-accent-gold"
                initial={{ scaleY: reduce ? 1 : 0 }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, margin: "-8%" }}
                whileInView={{ scaleY: 1 }}
                style={{ height: "calc(100% - 8px)" }}
              />
              <ol className="space-y-7">
                {MILESTONES.map((m, i) => (
                  <motion.li
                    className="flex items-start gap-4"
                    initial={{ opacity: reduce ? 1 : 0, x: reduce ? 0 : -12 }}
                    key={m.year}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    viewport={{ once: true, margin: "-6%" }}
                    whileInView={{ opacity: 1, x: 0 }}
                  >
                    <span className="w-10 shrink-0 text-[11px] font-semibold tabular-nums text-accent-gold">
                      {m.year}
                    </span>
                    <span className="text-sm leading-relaxed text-muted">{m.text}</span>
                  </motion.li>
                ))}
              </ol>
            </div>
          </Reveal>

          {/* ── Right: narrative + founder card + values ── */}
          <Reveal stagger className="space-y-10">
            <RevealItem>
              <div className="space-y-5 text-muted">
                <p>
                  {company.director} founded {company.name} in 2003. From our head office in
                  Sector 7, Kharghar, we plan, design, and build homes across Navi Mumbai. Our work
                  focuses on Panvel, Roadpali, Kalamboli, Vichimbe and Adhai Panvel.
                </p>
                <p>
                  We have delivered 10 residential projects. Three new redevelopment projects are
                  underway. We keep the same approach on every site — clear timelines, weekly
                  reviews, and honest paperwork at every step.
                </p>
              </div>
            </RevealItem>

            {/* ── Founder card ── */}
            <RevealItem className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
              <div className="relative w-fit">
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-accent-gold/70"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-accent-gold/70"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-accent-gold/70"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-accent-gold/70"
                />

                <div
                  className="flex h-[180px] w-[140px] items-center justify-center rounded-2xl border border-accent-gold/30 bg-gradient-to-b from-accent-deep via-surface to-background shadow-[0_16px_48px_rgba(0,0,0,0.3)]"
                  role="img"
                  aria-label={`Monogram for ${company.director}`}
                >
                  <span className="font-serif text-5xl font-medium text-accent-gold/80">DC</span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="font-accent text-xl italic leading-relaxed text-foreground opacity-90">
                  Every site we run reports up to the founder daily. The detail you see on-site is
                  the detail he signs off.
                </p>
                <p className="text-sm text-muted">
                  {company.director} &mdash; {company.directorRole}
                </p>
              </div>
            </RevealItem>

            {/* ── Values list ── */}
            <RevealItem>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                How we work
              </h3>
              <GoldDivider className="my-5" />
              <ul className="grid gap-3 sm:grid-cols-2">
                {VALUES.map((sentence) => (
                  <li
                    className="rounded-2xl border border-border/55 bg-black/30 px-5 py-4 text-sm leading-relaxed text-muted"
                    key={sentence}
                  >
                    {sentence}
                  </li>
                ))}
              </ul>
            </RevealItem>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
