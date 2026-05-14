"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

export function MarqueeStrip({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  const text =
    "◆ TRUSTED SINCE 2003 ◆ MAHARERA REGISTERED ◆ ON-TIME POSSESSION ◆ PREMIUM CRAFTSMANSHIP ◆";

  if (reduce) {
    return (
      <div className={cn("border-y border-accent-gold/25 bg-accent-gold py-4 text-accent-deep md:py-6", className)}>
        <p className="whitespace-normal px-8 text-center text-[11px] font-semibold uppercase tracking-[0.22em]">
          {text}
        </p>
      </div>
    );
  }

  return (
    <div aria-hidden className={cn("overflow-hidden border-y border-accent-gold/35 bg-accent-gold/95 text-accent-deep", className)}>
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex w-[200%] gap-24 whitespace-nowrap py-5 text-[12px] font-semibold uppercase tracking-[0.22em] md:py-7"
      >
        {[0, 1].map((key) => (
          <span key={key}>{text}</span>
        ))}
      </motion.div>
    </div>
  );
}
