"use client";

import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type Props = {
  /** Maximum pixel pull on each axis. Keep small — 4–8px reads well. */
  strength?: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Subtle pointer-following pull on a wrapper element.
 * No-op on touch devices and under prefers-reduced-motion.
 */
export function MagneticButton({ strength = 6, className, children }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(pointer: coarse)");
    setCoarse(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setCoarse(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.18 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.18 });
  const tx = useTransform(x, (v) => `${v}px`);
  const ty = useTransform(y, (v) => `${v}px`);

  const enabled = !reduce && !coarse;

  function onMove(event: React.PointerEvent<HTMLSpanElement>) {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (event.clientX - cx) / (rect.width / 2);
    const dy = (event.clientY - cy) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * strength);
    y.set(Math.max(-1, Math.min(1, dy)) * strength);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.span
      ref={ref}
      className={cn("inline-flex", className)}
      style={enabled ? { translateX: tx, translateY: ty } : undefined}
      onPointerMove={enabled ? onMove : undefined}
      onPointerLeave={enabled ? reset : undefined}
      onPointerCancel={enabled ? reset : undefined}
      onBlur={enabled ? reset : undefined}
    >
      {children}
    </motion.span>
  );
}
