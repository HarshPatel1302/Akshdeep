"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

export function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  const pathKey = pathname ?? "/";

  if (reduceMotion) {
    return (
      <motion.div key={pathKey} className="relative min-h-svh bg-background">
        {children}
      </motion.div>
    );
  }

  return (
    <div className="relative min-h-svh overflow-x-clip bg-background">
      <motion.div
        key={`${pathKey}-page`}
        className="relative z-10"
        initial={{ opacity: 0.28, clipPath: "inset(0 0 8% 0)" }}
        animate={{
          opacity: 1,
          clipPath: "inset(0 0 0% 0)",
        }}
        transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>

      <AnimatePresence initial={false}>
        <motion.div
          key={pathKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[130] bg-accent-gold will-change-transform shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)]"
          initial={{ y: "105%" }}
          animate={{ y: ["105%", "0%", "0%", "-105%"] }}
          transition={{
            duration: 1.06,
            times: [0, 0.35, 0.58, 1],
            ease: [0.76, 0, 0.24, 1],
          }}
        />
      </AnimatePresence>
    </div>
  );
}
