"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";

import { cn } from "@/lib/utils";

type RevealHeadingProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Initial delay in seconds. */
  delay?: number;
  /** Per-line stagger in seconds. */
  stagger?: number;
  id?: string;
};

const easing = [0.22, 1, 0.36, 1] as const;

/**
 * Line-by-line mask + translate reveal for display headings.
 * Pass text with explicit `\n` line breaks to control wrapping;
 * otherwise the whole string animates as one line.
 */
export function RevealHeading({
  text,
  as: Tag = "h2",
  className,
  delay = 0.05,
  stagger = 0.08,
  id,
}: RevealHeadingProps) {
  const reduce = useReducedMotion();
  const lines = text.split("\n");

  if (reduce) {
    return (
      <Tag id={id} className={className}>
        {lines.map((line, i) => (
          <span key={`${line}-${i}`} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={cn(className)}>
      {lines.map((line, lineIdx) => (
        <span key={`${line}-${lineIdx}`} className="block overflow-hidden">
          <motion.span
            className="block will-change-transform"
            initial={{ y: "110%", clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ y: "0%", clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.9,
              delay: delay + lineIdx * stagger,
              ease: easing,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
