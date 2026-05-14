"use client";

import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from "framer-motion";
import type { ElementType } from "react";

type RevealProps = {
  as?: ElementType;
  delay?: number;
  /** Vertical translate distance in pixels. */
  y?: number;
  /** When true, child elements are revealed with a stagger via Reveal.Item below. */
  stagger?: boolean;
  /** Stagger gap in seconds. */
  staggerDelay?: number;
  className?: string;
  children: React.ReactNode;
} & Omit<HTMLMotionProps<"div">, "children" | "as">;

const easing = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  as,
  delay = 0,
  y = 24,
  stagger = false,
  staggerDelay = 0.1,
  className,
  children,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motion(as ?? "div") as typeof motion.div;

  const containerVariants: Variants = stagger
    ? {
        hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduce ? 0 : 0.7,
            ease: easing,
            delay: reduce ? 0 : delay,
            staggerChildren: reduce ? 0 : staggerDelay,
            when: "beforeChildren",
          },
        },
      }
    : {
        hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: reduce ? 0 : 0.7,
            ease: easing,
            delay: reduce ? 0 : delay,
          },
        },
      };

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12%" }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: easing,
    },
  },
};

export function RevealItem({
  className,
  children,
  ...rest
}: HTMLMotionProps<"div"> & { className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} variants={itemVariants} {...rest}>
      {children}
    </motion.div>
  );
}
