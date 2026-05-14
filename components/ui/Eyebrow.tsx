"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: React.ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: EyebrowProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <p
        className={cn(
          "flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-accent-gold",
          className,
        )}
      >
        <span className="h-px w-[40px] bg-accent-gold" aria-hidden />
        {children}
      </p>
    );
  }

  return (
    <motion.p
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.12 },
        },
      }}
      className={cn(
        "flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.2em] text-accent-gold",
        className,
      )}
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, width: 0 },
          visible: {
            opacity: 1,
            width: "40px",
            transition: { duration: 0.45 },
          },
        }}
        aria-hidden
        className="h-px rounded-full bg-accent-gold origin-left overflow-hidden inline-block translate-y-[0.5px]"
      />
      <motion.span
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { delay: 0.12, duration: 0.4 },
          },
        }}
      >
        {children}
      </motion.span>
    </motion.p>
  );
}
