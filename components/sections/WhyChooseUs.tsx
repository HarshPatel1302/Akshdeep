"use client";

import type { Feature } from "@/data/features";
import type { LucideIcon } from "lucide-react";
import {
  Compass,
  Hammer,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Timer,
} from "lucide-react";

import { motion, useReducedMotion } from "framer-motion";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { cn } from "@/lib/utils";

const ICONS: Record<Feature["icon"], LucideIcon> = {
  clock: Timer,
  shield: ShieldCheck,
  hammer: Hammer,
  compass: Compass,
  mapPin: MapPin,
  indianRupee: IndianRupee,
};

type Props = {
  features: Feature[];
};

export function WhyChooseUs({ features }: Props) {
  const reduce = useReducedMotion();

  return (
    <section aria-labelledby="why-heading" className="relative border-y border-border/35 bg-surface px-6 py-16 md:px-12 md:py-32" id="why-us">
      <div className="relative mx-auto w-full max-w-7xl space-y-14">
        <Reveal stagger as="header" className="space-y-4">
          <RevealItem>
            <Eyebrow>{`03 — Why us`}</Eyebrow>
          </RevealItem>
          <RevealHeading
            as="h2"
            className="font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight"
            id="why-heading"
            text="Why families choose Akshdeep."
          />
          <RevealItem>
            <p className="max-w-3xl text-muted">
              Six simple reasons buyers — first-time and repeat — keep coming back to us.
            </p>
          </RevealItem>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = ICONS[feature.icon];

            return (
              <motion.article
                key={feature.title}
                className={cn(
                  "group rounded-[26px] border border-accent-gold/25 bg-background/52 px-7 py-8 shadow-inner transition hover:-translate-y-2 hover:shadow-gold-glow",
                )}
                initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0.2, y: 22 }}
                transition={{
                  delay: reduce ? 0 : index * 0.05,
                  duration: reduce ? 0 : 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                viewport={{ margin: "-8%", once: true }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <Icon aria-hidden className="h-10 w-10 text-accent-gold" />

                <h3 className="mt-5 font-serif text-2xl text-foreground transition group-hover:text-accent-gold-soft">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{feature.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
