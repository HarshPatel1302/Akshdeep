"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ringX = useSpring(x, { damping: 40, stiffness: 230, mass: 0.45 });
  const ringY = useSpring(y, { damping: 40, stiffness: 230, mass: 0.45 });
  const ringScale = useSpring(1, { damping: 28, stiffness: 260, mass: 0.3 });

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;

    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setEnabled(true);

    let frame = 0;

    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        x.set(event.clientX);
        y.set(event.clientY);

        const over = document.elementFromPoint(event.clientX, event.clientY) as HTMLElement | null;
        const grow = !!over?.closest('[data-cursor="grow"]');
        ringScale.set(grow ? 1.72 : 1);
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [ringScale, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[110] hidden lg:block">
      <motion.span
        className="absolute left-0 top-0 h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent-gold/60"
        style={{ x: ringX, y: ringY, scale: ringScale }}
      />

      <motion.span
        className="absolute left-0 top-0 h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold shadow-[0_0_22px_rgba(201,169,97,0.45)]"
        style={{ x, y }}
      />
    </div>
  );
}
