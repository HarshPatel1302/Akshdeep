"use client";

import { motion, useReducedMotion } from "framer-motion";

import type { Testimonial } from "@/data/testimonials";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { cn } from "@/lib/utils";

type Props = {
  items: Testimonial[];
};

function Stars() {
  return (
    <div aria-label="5 out of 5 stars" className="flex gap-0.5" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          aria-hidden
          className="h-3.5 w-3.5 fill-accent-gold"
          key={i}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials({ items }: Props) {
  const reduceMotion = useReducedMotion();
  const loop = [...items, ...items, ...items];

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="border-t border-border/35 bg-[#080c12] px-0 py-16 md:py-32"
      id="testimonials"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <Reveal stagger as="header" className="space-y-4">
          <RevealItem>
            <Eyebrow>06 — Testimonials</Eyebrow>
          </RevealItem>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <RevealHeading
                as="h2"
                className="font-serif text-[clamp(2rem,4vw,3.55rem)] leading-tight"
                id="testimonials-heading"
                text="Real words from families who chose us."
              />
              <RevealItem>
                <GoldDivider className="mt-6" />
              </RevealItem>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#080c12] via-[#080c12]/40 to-transparent md:w-24"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#080c12] via-[#080c12]/40 to-transparent md:w-24"
        />

        <motion.div
          animate={
            reduceMotion
              ? { x: 0 }
              : { x: [0, -1200] }
          }
          className={cn(
            "flex w-max cursor-grab gap-6 px-8 active:cursor-grabbing md:px-12",
          )}
          drag={reduceMotion ? false : "x"}
          dragConstraints={{ left: -2600, right: 520 }}
          dragElastic={0.12}
          dragTransition={{ bounceStiffness: 180, bounceDamping: 18 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 52, repeat: Infinity, repeatType: "mirror", ease: "linear" }
          }
        >
          {loop.map((item, idx) => (
            <blockquote
              aria-label={`Testimonial from ${item.name}`}
              className={cn(
                "relative w-[min(360px,76vw)] shrink-0 overflow-hidden rounded-3xl",
                "border border-accent-gold/25 bg-black/45 p-8",
                "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)] backdrop-blur-xl",
              )}
              key={`${item.name}-${idx}`}
            >
              {/* Large decorative opening quote */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-5 top-3 select-none font-serif leading-none text-foreground opacity-[0.065]"
                style={{ fontSize: "7rem" }}
              >
                &ldquo;
              </span>

              <div className="relative z-10 space-y-5">
                <Stars />
                <p className="text-[15px] leading-relaxed text-foreground opacity-90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="space-y-1 border-t border-white/8 pt-5 text-sm text-muted">
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p className="text-xs uppercase tracking-[0.24em]">{item.locality}</p>
                </footer>
              </div>
            </blockquote>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
