"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type RevealTextProps = {
  children: string;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "p" | "span" | "div";
};

const MOTION_TAGS = {
  p: motion.p,
  span: motion.span,
  div: motion.div,
} as const;

export function RevealText({
  children,
  className,
  stagger = 0.055,
  delay = 0,
  as = "span",
}: RevealTextProps) {
  const reduce = useReducedMotion();
  const words = children.split(/\s+/).filter(Boolean);

  const Tag = MOTION_TAGS[as];

  if (reduce) {
    if (as === "p") {
      return <p className={className}>{children}</p>;
    }
    if (as === "div") {
      return <div className={className}>{children}</div>;
    }

    return <span className={className}>{children}</span>;
  }

  return (
    <Tag className={cn("inline-flex flex-wrap gap-x-[0.35ch]", className)} layout={false}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{
              duration: 0.78,
              delay: delay + idx * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : null}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
