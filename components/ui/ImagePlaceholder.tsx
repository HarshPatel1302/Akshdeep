"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/utils";

export type ImagePlaceholderAspect =
  | "16/9"
  | "16/11"
  | "4/3"
  | "1/1"
  | "3/4"
  | "21/9"
  | "auto";

export type ImagePlaceholderProps = {
  /** Locked CSS aspect ratio so swapping in real images causes no layout shift. */
  aspectRatio?: ImagePlaceholderAspect;
  /** Label shown in the centre. Defaults to "Image coming soon". */
  label?: string;
  /** Soften the placeholder (used for teaser/secondary cards). */
  muted?: boolean;
  /** Pass true if the placeholder fills an absolute parent (e.g. hero background). */
  fill?: boolean;
  /** Hide the label visually but keep the placeholder structure. */
  hideLabel?: boolean;
  /**
   * Animate a clip-path mask reveal (`inset(0 100% 0 0)` → `inset(0)`)
   * when the placeholder enters the viewport. No-op under prefers-reduced-motion.
   */
  reveal?: boolean;
  /**
   * Peak Y-axis displacement, in pixels, applied as a subtle parallax tied to
   * the placeholder's own scroll progress. `0` (default) disables the effect.
   * No-op under prefers-reduced-motion.
   */
  parallax?: number;
  className?: string;
};

const revealEase = [0.22, 1, 0.36, 1] as const;

const revealVariants: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0 0 0)",
    transition: { duration: 0.9, ease: revealEase },
  },
};

export function ImagePlaceholder({
  aspectRatio = "16/9",
  label = "Image coming soon",
  muted = false,
  fill = false,
  hideLabel = false,
  reveal = false,
  parallax = 0,
  className,
}: ImagePlaceholderProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxRange = parallax > 0 && !reduce ? parallax : 0;
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxRange, parallaxRange]);

  const baseClassName = cn(
    "akb-image-placeholder relative isolate overflow-hidden bg-surface-2",
    "ring-1 ring-inset ring-accent-gold/15",
    fill ? "absolute inset-0 h-full w-full" : "w-full",
    muted ? "opacity-70" : "",
    className,
  );

  const sizeStyle = fill || aspectRatio === "auto" ? undefined : { aspectRatio };
  const motionStyle = parallaxRange > 0 ? { y } : undefined;

  const inner = (
    <>
      <span
        aria-hidden
        className="akb-image-placeholder__shimmer pointer-events-none absolute inset-0"
      />

      {!hideLabel ? (
        <span className="pointer-events-none absolute inset-0 grid place-items-center">
          <span className="font-accent text-[13px] italic tracking-[0.04em] text-muted opacity-80">
            {label}
          </span>
        </span>
      ) : null}
    </>
  );

  if (reveal && !reduce) {
    return (
      <motion.div
        ref={ref}
        aria-hidden
        data-image-placeholder
        className={baseClassName}
        style={{ ...sizeStyle, ...motionStyle }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-10%" }}
        variants={revealVariants}
      >
        {inner}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      aria-hidden
      data-image-placeholder
      className={baseClassName}
      style={{ ...sizeStyle, ...motionStyle }}
    >
      {inner}
    </motion.div>
  );
}
