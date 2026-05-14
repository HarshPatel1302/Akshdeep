"use client";

import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "akshdeep_loaded";

function useHydratedMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
}

export function Loader() {
  const mounted = useHydratedMounted();
  const reduceMotion = useReducedMotion();
  const clip = useMotionValue("inset(0 100% 0 0)");
  const clipTemplate = useMotionTemplate`${clip}`;

  const [visible, setVisible] = useState(false);

  const ready = useMemo(() => mounted, [mounted]);

  useEffect(() => {
    if (!ready) return;
    if (sessionStorage.getItem(STORAGE_KEY) === "true") return;
    setVisible(true);

    if (reduceMotion) {
      const dismiss = (): void => {
        sessionStorage.setItem(STORAGE_KEY, "true");
        setVisible(false);
      };

      const tid = window.setTimeout(() => dismiss(), 900);
      return () => window.clearTimeout(tid);
    }

    const controls = animate(clip, "inset(0 0 0 0)", {
      delay: 1.52,
      duration: 1.08,
      ease: [0.76, 0, 0.24, 1],
      onComplete: () =>
        window.setTimeout(() => {
          sessionStorage.setItem(STORAGE_KEY, "true");
          setVisible(false);
        }, 240),
    });

    return () => controls.stop();
  }, [clip, reduceMotion, ready]);

  if (!visible) return null;

  return (
    <motion.div
      aria-busy="true"
      aria-label="Akshdeep loading overlay"
      className="fixed inset-0 z-[140] overflow-hidden bg-background grid place-items-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        style={{ clipPath: clipTemplate }}
        className="absolute inset-0 grid place-items-center bg-surface shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
      >
        {/* clip-path reveals the surface behind the marquee loader */}
      </motion.div>

      <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center">
        <motion.span
          className="font-serif text-4xl uppercase tracking-[0.35em] text-accent-gold md:text-[2.85rem]"
          initial={{ opacity: 0 }}
          animate={{ opacity: reduceMotion ? 1 : [0.15, 1, 1, 1] }}
          transition={{
            duration: reduceMotion ? 0.2 : 1.52,
            times: reduceMotion ? undefined : [0, 0.25, 0.86, 1],
          }}
        >
          AKSHDEEP
        </motion.span>

        <motion.div className="relative h-px w-[min(560px,80vw)] origin-left rounded-full bg-gradient-to-r from-transparent via-accent-gold to-accent-gold/30">
          {!reduceMotion ? (
            <motion.span
              className="absolute inset-y-[-2px] left-0 bg-accent-gold/90 shadow-[0_0_42px_rgba(201,169,97,0.35)] rounded-full block h-[5px]"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 1, 1] }}
              transition={{
                duration: 1.45,
                times: [0, 0.78, 1],
                ease: [0.65, 0, 0.35, 1],
              }}
              style={{ width: "100%", transformOrigin: "left" }}
            />
          ) : null}
        </motion.div>
      </div>
    </motion.div>
  );
}
