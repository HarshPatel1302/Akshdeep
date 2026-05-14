"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type HeadingTag = "h1" | "h2" | "h3" | "h4";

const MOTION_HEADINGS: Record<HeadingTag, typeof motion.h2> = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  h4: motion.h4,
};

type SectionHeadingProps = {
  as?: HeadingTag;
  className?: string;
  eyebrow?: string;
  eyebrowMuted?: boolean;
  children: string;
};

export function SectionHeading({
  as = "h2",
  eyebrow,
  eyebrowMuted,
  children,
  className,
}: SectionHeadingProps) {
  const reduce = useReducedMotion();
  const words = children.split(" ").filter(Boolean);
  const Component = MOTION_HEADINGS[as];

  const animatedHeading = (
    <Component
      className={cn(
        "font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] tracking-tight",
        className,
      )}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="mr-[0.35ch] inline-block overflow-hidden pb-1">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.8,
              delay: idx * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Component>
  );

  const staticHeading = (
    <Component className={cn("font-serif text-[clamp(2rem,4vw,3.5rem)] leading-tight", className)}>
      {children}
    </Component>
  );

  return (
    <header className="space-y-3">
      {eyebrow ? (
        <p
          className={cn(
            "text-[13px] font-medium uppercase tracking-[0.2em] text-accent-gold",
            eyebrowMuted && "opacity-85",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <div>{reduce ? staticHeading : animatedHeading}</div>
    </header>
  );
}
