"use client";

import { animate } from "framer-motion";
import { motion, useReducedMotion } from "framer-motion";
import { useMotionValue } from "framer-motion";

import { scrollToTop } from "@/lib/scroll";

export function BackToTop() {
  const reduceMotion = useReducedMotion();
  const rotation = useMotionValue(0);

  async function handleClick() {
    scrollToTop();

    if (!reduceMotion) {
      await animate(rotation, rotation.get() + 360, {
        duration: 0.85,
        ease: [0.22, 1, 0.36, 1],
      });
    }
  }

  return (
    <motion.button
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-[80] hidden h-12 w-12 place-items-center rounded-full border border-accent-gold/40 bg-accent-gold text-background shadow-gold-glow sm:grid lg:bottom-10 lg:right-10"
      style={{ rotate: reduceMotion ? 0 : rotation }}
      type="button"
      data-cursor="grow"
      whileTap={{ scale: 0.95 }}
      onClick={() => void handleClick()}
    >
      <span aria-hidden className="select-none text-lg font-semibold">
        ↑
      </span>
    </motion.button>
  );
}
