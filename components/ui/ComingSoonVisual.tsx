"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef } from "react";

import { type ImagePlaceholderAspect } from "@/components/ui/ImagePlaceholder";
import { cn } from "@/lib/utils";

const revealEase = [0.22, 1, 0.36, 1] as const;

const revealVariants: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  visible: {
    clipPath: "inset(0 0 0 0)",
    transition: { duration: 0.9, ease: revealEase },
  },
};

export type ComingSoonVisualProps = {
  aspectRatio?: ImagePlaceholderAspect;
  reveal?: boolean;
  parallax?: number;
  className?: string;
};

export function ComingSoonVisual({
  aspectRatio = "16/11",
  reveal = false,
  parallax = 0,
  className,
}: ComingSoonVisualProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxRange = parallax > 0 && !reduce ? parallax : 0;
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxRange, parallaxRange]);

  const baseClassName = cn(
    "akb-coming-soon-visual relative isolate overflow-hidden bg-surface-2",
    "ring-1 ring-inset ring-accent-gold/15",
    "w-full text-accent-gold/85",
    className,
  );

  const sizeStyle = aspectRatio === "auto" ? undefined : { aspectRatio };
  const motionStyle = parallaxRange > 0 ? { y } : undefined;

  const svg = (
    <svg
      aria-hidden
      className="absolute inset-0 h-full w-full p-[6%] text-accent-gold/90"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 400 220"
    >
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.15}>
        {/* Tower under construction */}
        <path d="M118 178 L118 88 L262 88 L262 178" />
        <path d="M128 178 L128 96 L252 96 L252 178" />
        <path d="M138 178 L138 104 L242 104 L242 178" />
        <path d="M148 178 L148 112 L232 112 L232 178" />
        <path d="M158 178 L158 120 L222 120 L222 178" />
        <line x1="138" y1="130" x2="232" y2="130" />
        <line x1="138" y1="146" x2="232" y2="146" />
        <line x1="138" y1="162" x2="232" y2="162" />
        {/* Scaffolding hint */}
        <line className="akb-cs-scaffold" x1="108" y1="178" x2="108" y2="72" opacity={0.55} />
        <line className="akb-cs-scaffold" x1="272" y1="178" x2="272" y2="72" opacity={0.55} />
        <line x1="108" y1="100" x2="272" y2="100" opacity={0.35} />
        <line x1="108" y1="124" x2="272" y2="124" opacity={0.35} />
      </g>
      {/* Crane */}
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2}>
        <line x1="292" y1="178" x2="292" y2="44" />
        <g className="akb-cs-crane-jib" style={{ transformOrigin: "292px 44px" }}>
          <line x1="292" y1="44" x2="356" y2="58" />
          <line x1="332" y1="52" x2="332" y2="108" />
          <g className="akb-cs-hook">
            <line x1="332" y1="108" x2="332" y2="124" />
            <path d="M326 124 Q332 132 338 124" />
          </g>
        </g>
      </g>
    </svg>
  );

  const inner = (
    <>
      <span
        aria-hidden
        className="akb-image-placeholder__shimmer pointer-events-none absolute inset-0 opacity-40"
      />
      {svg}
    </>
  );

  if (reveal && !reduce) {
    return (
      <motion.div
        ref={ref}
        aria-hidden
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
    <motion.div ref={ref} aria-hidden className={baseClassName} style={{ ...sizeStyle, ...motionStyle }}>
      {inner}
    </motion.div>
  );
}
