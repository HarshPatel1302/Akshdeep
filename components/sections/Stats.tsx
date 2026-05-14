"use client";

import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";

type MetricRow = {
  caption: string;
  to: number;
  suffix?: string;
  decimals?: number;
  prefix?: string;
};

const METRICS: MetricRow[] = [
  { caption: "Years of Experience", to: 20, suffix: "+" },
  { caption: "Completed Projects", to: 10, suffix: "" },
  { caption: "Happy Families", to: 1100, suffix: "+" },
  { caption: "Sq.Ft. Developed", to: 1, suffix: "M+", decimals: 0 },
];

export function Stats() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="border-y border-border/35 bg-background px-6 py-16 text-foreground md:px-12 md:py-32"
      id="stats"
    >
      <div className="mx-auto w-full max-w-7xl space-y-14">
        <Reveal stagger as="header" className="space-y-4">
          <RevealItem>
            <Eyebrow>04 — By the numbers</Eyebrow>
          </RevealItem>
          <RevealHeading
            as="h2"
            className="font-serif text-[clamp(2rem,4vw,3.65rem)]"
            id="stats-heading"
            text="Numbers that speak for us."
          />
          <RevealItem>
            <GoldDivider />
          </RevealItem>
        </Reveal>

        {/* Grid with vertical gold dividers between columns */}
        <div className="grid divide-y divide-border/40 md:divide-x md:divide-y-0 md:grid-cols-4">
          {METRICS.map((metric, i) => (
            <div
              key={metric.caption}
              className="px-0 py-8 md:py-0 md:px-10 first:md:pl-0 last:md:pr-0"
            >
              <AnimatedCounter
                decimals={metric.decimals}
                duration={2.05}
                label={metric.caption}
                prefix={metric.prefix ?? ""}
                suffix={metric.suffix ?? ""}
                to={metric.to}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
