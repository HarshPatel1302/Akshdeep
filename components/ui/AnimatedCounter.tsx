"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

import { cn } from "@/lib/utils";

export type AnimatedCounterProps = {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  decimals?: number;
  label?: string;
  compact?: boolean;
  className?: string;
};

function formatMetric(value: number, decimals: number): string {
  if (decimals > 0) return value.toFixed(decimals);

  const rounded = Math.round(value);

  try {
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(
      rounded,
    );
  } catch {
    return rounded.toLocaleString();
  }
}

export function AnimatedCounter({
  to,
  prefix = "",
  suffix = "",
  duration = 2,
  decimals = 0,
  label,
  compact,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px", once: true });
  const count = useMotionValue(0);
  const prefersReducedMotion = usePrefersReducedMotion();
  const hasAnimated = useRef(false);

  const display = useTransform(count, (latest) =>
    `${prefix}${formatMetric(latest, decimals)}${suffix}`,
  );

  useEffect(() => {
    if (!inView || prefersReducedMotion === null || hasAnimated.current) return;

    hasAnimated.current = true;

    if (prefersReducedMotion) {
      count.jump(to);

      return undefined;
    }

    const controls = animate(count, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
    });

    return () => controls.stop();
  }, [count, duration, inView, prefersReducedMotion, to]);

  return (
    <div ref={ref} className={cn("tabular-nums", className)}>
      <p
        className={cn(
          "font-serif text-accent-gold",
          compact ? "text-2xl md:text-3xl" : "text-4xl md:text-5xl",
        )}
      >
        <motion.span>{display}</motion.span>
      </p>
      {label ? (
        <p
          className={cn(
            "mt-2 max-w-xl font-medium uppercase tracking-[0.26em] text-muted",
            compact ? "text-[10px]" : "text-[11px]",
          )}
        >
          {label}
        </p>
      ) : null}
    </div>
  );
}
