"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { ClipboardCheck, KeyRound, Lightbulb, PenTool } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { cn } from "@/lib/utils";

const STEPS: Array<{
  title: string;
  subtitle: string;
  detail: string;
  icon: LucideIcon;
}> = [
  {
    title: "Vision",
    subtitle: "We start with the land and the buyer.",
    detail:
      "We study the location, the neighbourhood, and what families actually need before we draw a single line.",
    icon: Lightbulb,
  },
  {
    title: "Design",
    subtitle: "Plans built around real homes.",
    detail:
      "Layouts are tested for light, ventilation, and Vastu. Materials and finishes are chosen for daily use, not the brochure.",
    icon: PenTool,
  },
  {
    title: "Build",
    subtitle: "Weekly reviews, clean sites.",
    detail:
      "Every slab is checked, every contractor is reviewed, and every change is recorded — so timelines stay honest.",
    icon: ClipboardCheck,
  },
  {
    title: "Handover",
    subtitle: "Keys, papers, and peace of mind.",
    detail:
      "We close every snag and hand over the home with clean documentation, AMC details, and a clear next step.",
    icon: KeyRound,
  },
];

export function Process() {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="process-heading"
      className="border-y border-border/35 bg-background px-6 py-16 md:px-12 md:py-32"
      id="process"
    >
      <div className="mx-auto w-full max-w-7xl space-y-14">
        <Reveal stagger as="header" className="space-y-5">
          <RevealItem>
            <Eyebrow>05 — How we build</Eyebrow>
          </RevealItem>
          <RevealHeading
            as="h2"
            className="font-serif text-[clamp(2rem,4vw,3.6rem)] leading-tight"
            id="process-heading"
            text="Four steps — from idea to keys."
          />
          <RevealItem>
            <GoldDivider />
          </RevealItem>
          <RevealItem>
            <p className="max-w-3xl text-muted">
              The same way of working on every project — clear, careful, and on time.
            </p>
          </RevealItem>
        </Reveal>

        {/* ── Mobile accordion ── */}
        <div className="space-y-3 md:hidden">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const expanded = openIndex === index;
            return (
              <div
                className="overflow-hidden rounded-3xl border border-border/50 bg-surface/60"
                key={step.title}
              >
                <button
                  aria-expanded={expanded}
                  className={cn(
                    "flex w-full gap-5 px-5 py-6 text-left transition-colors",
                    expanded ? "bg-accent-gold/10" : "",
                  )}
                  type="button"
                  onClick={() => setOpenIndex(expanded ? -1 : index)}
                >
                  <span className="mt-1 inline-grid h-14 w-14 shrink-0 place-items-center rounded-full border border-accent-gold/45 bg-black/48">
                    <span className="font-serif text-xs font-semibold text-accent-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                  <span className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                      Phase {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="block font-serif text-2xl">{step.title}</span>
                    <span className="block text-sm text-muted">{step.subtitle}</span>
                  </span>
                </button>
                {expanded && (
                  <p className="border-t border-accent-gold/25 px-5 pb-7 pt-5 text-sm leading-relaxed text-muted">
                    {step.detail}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* ── Desktop visual timeline ── */}
        <div className="relative hidden md:block">
          {/* Vertical gold line */}
          <div aria-hidden className="absolute left-7 top-0 h-full w-px bg-border/60" />
          <motion.div
            aria-hidden
            className="absolute left-7 top-0 w-[2px] origin-top rounded-full bg-accent-gold"
            initial={{ scaleY: reduceMotion ? 1 : 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, margin: "-10%" }}
            whileInView={{ scaleY: 1 }}
            style={{ height: "100%" }}
          />

          <ol className="space-y-16">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.li
                  className="relative flex items-start gap-10"
                  initial={{ opacity: reduceMotion ? 1 : 0, x: reduceMotion ? 0 : -16 }}
                  key={step.title}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  viewport={{ once: true, margin: "-8%" }}
                  whileInView={{ opacity: 1, x: 0 }}
                >
                  {/* Step number circle */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-accent-gold bg-background">
                    <span className="font-serif text-sm font-semibold text-accent-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-gold">
                        Phase {String(index + 1).padStart(2, "0")}
                      </p>
                      <span className="inline-grid h-8 w-8 place-items-center rounded-full border border-border/60 bg-surface">
                        <Icon aria-hidden className="h-4 w-4 text-muted" />
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl">{step.title}</h3>
                    <p className="text-lg text-accent-gold-soft">{step.subtitle}</p>
                    <p className="max-w-2xl text-muted">{step.detail}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
