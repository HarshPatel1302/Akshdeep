"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import { GoldDivider } from "@/components/ui/GoldDivider";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { company } from "@/data/company";

const LEFT_COPY = "A Legacy of Trust in Navi Mumbai Real Estate.";

const MILESTONES = [
  { year: "2003", text: "Founded in Kharghar — first land acquisition" },
  { year: "2008", text: "Delivered 100th family home; zero delay record" },
  { year: "2015", text: "Expanded to Panvel & Taloja corridors" },
  { year: "2020", text: "Launched co-working + mixed-use typologies" },
  { year: "2026", text: "Active on 3 concurrent MahaRERA projects" },
];

export function About() {
  const reduce = useReducedMotion();
  const tokens = LEFT_COPY.replace(/\.$/, "").split(" ");

  return (
    <section
      aria-labelledby="about-heading"
      className="border-t border-border/35 bg-background py-16 md:py-32"
      id="about"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid gap-14 md:grid-cols-2 md:items-start md:gap-20">

          {/* ── Left: headline + milestone timeline ── */}
          <div className="space-y-10">
            <Eyebrow>01 — About</Eyebrow>
            <GoldDivider />
            <h2
              className="font-serif text-[clamp(2.4rem,4vw,4.2rem)] leading-[1] tracking-tight"
              id="about-heading"
            >
              {!reduce ? (
                tokens.map((word, idx) => (
                  <span
                    className={idx === tokens.length - 1 ? "mr-0 inline-block pb-4" : "mr-[0.45ch] inline-block pb-4"}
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
                LEFT_COPY
              )}
            </h2>

            {/* ── Vertical milestone timeline ── */}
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
                    transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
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
          </div>

          {/* ── Right: copy + founder card ── */}
          <div className="space-y-8">
            <p className="text-muted">
              Guided by founder {company.director}, Akshdeep Builder &amp; Developer has
              consistently balanced aspiration with pragmatic delivery — orchestrating community
              rhythms, allied consultants, and disciplined site reporting.
            </p>
            <p className="text-muted">
              We believe residences should amplify Indian lifestyles with honest materials,
              thoughtfully drawn floor plates, and ceremonies that commemorate every
              handover — not just spreadsheets.
            </p>

            {/* ── Founder card ── */}
            <div className="grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
              {/* Monogram frame (placeholder since /founder.jpg doesn't exist) */}
              <div className="relative w-fit">
                {/* Corner bracket decoration */}
                <span aria-hidden className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l-2 border-t-2 border-accent-gold/70" />
                <span aria-hidden className="pointer-events-none absolute right-0 top-0 h-6 w-6 border-r-2 border-t-2 border-accent-gold/70" />
                <span aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-accent-gold/70" />
                <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-accent-gold/70" />

                <div
                  className="flex h-[180px] w-[140px] items-center justify-center rounded-2xl border border-accent-gold/30 bg-gradient-to-b from-accent-deep via-surface to-background shadow-[0_16px_48px_rgba(0,0,0,0.3)]"
                  role="img"
                  aria-label={`Monogram for ${company.director}`}
                >
                  <span className="font-serif text-5xl font-medium text-accent-gold/80">DC</span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="font-accent text-xl italic leading-relaxed text-foreground/90">
                  An organisation is only as steadfast as its founder — the details you see
                  on-site are routed through Akshdeep&apos;s leadership daily.
                </p>
                <p className="text-sm text-muted">
                  {company.director} &mdash; {company.directorRole}
                </p>
                <Link
                  className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-accent-gold"
                  data-cursor="grow"
                  href="/about"
                >
                  Read Our Story <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
