"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

import { ImagePlaceholder, type ImagePlaceholderAspect } from "@/components/ui/ImagePlaceholder";
import { cn } from "@/lib/utils";

export type ProjectImageProps = {
  src: string;
  alt: string;
  /**
   * Locked aspect ratio (matches `ImagePlaceholder`) so a real photo never
   * causes layout shift relative to its placeholder counterpart.
   */
  aspectRatio?: ImagePlaceholderAspect;
  /**
   * Peak Y-axis displacement, in pixels, applied as a subtle parallax tied
   * to the image's own scroll progress. `0` (default) disables the effect.
   * No-op under prefers-reduced-motion.
   */
  parallax?: number;
  /**
   * Animate a clip-path mask reveal (`inset(0 100% 0 0)` → `inset(0)`) when
   * the image enters the viewport. No-op under prefers-reduced-motion.
   */
  reveal?: boolean;
  /**
   * Responsive `sizes` hint passed to `next/image`. Defaults to the 1/2/3
   * column grid used by the Projects section.
   */
  sizes?: string;
  /** Passed to the underlying `img` as CSS `object-position` (e.g. hero focal bias). */
  objectPosition?: string;
  /** Extra classes on the `next/image` element (e.g. subtle scale). */
  imageClassName?: string;
  /** When true, image loads with higher priority (e.g. hero mobile thumbnail). */
  priority?: boolean;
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

const DEFAULT_SIZES =
  "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, min(100vw, 480px)";

export function ProjectImage({
  src,
  alt,
  aspectRatio = "16/11",
  parallax = 0,
  reveal = false,
  sizes = DEFAULT_SIZES,
  objectPosition,
  imageClassName,
  priority = false,
  className,
}: ProjectImageProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const parallaxRange = parallax > 0 && !reduce ? parallax : 0;
  const y = useTransform(scrollYProgress, [0, 1], [-parallaxRange, parallaxRange]);

  if (failed) {
    return (
      <ImagePlaceholder
        aspectRatio={aspectRatio}
        reveal={reveal}
        parallax={parallax}
        className={className}
      />
    );
  }

  const baseClassName = cn(
    "akb-project-image relative isolate overflow-hidden bg-surface-2",
    "ring-1 ring-inset ring-accent-gold/15",
    "w-full",
    className,
  );

  const sizeStyle = aspectRatio === "auto" ? undefined : { aspectRatio };
  const motionStyle = parallaxRange > 0 ? { y } : undefined;

  const imgStyle = objectPosition ? { objectPosition } : undefined;

  const inner = (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        priority={priority}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
        onLoadingComplete={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "relative z-0 object-cover transition-opacity duration-700 ease-out",
          "[filter:contrast(1.06)_saturate(1.08)]",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName,
        )}
        style={imgStyle}
      />

      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-[1] bg-surface-2 transition-opacity duration-500",
          loaded ? "opacity-0" : "opacity-100",
        )}
      >
        <span
          aria-hidden
          className="akb-image-placeholder__shimmer pointer-events-none absolute inset-0"
        />
      </span>

      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-1/2 bg-gradient-to-t from-background/55 via-background/15 to-transparent"
      />

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[2] ring-1 ring-inset ring-accent-gold/15"
      />
    </>
  );

  if (reveal && !reduce) {
    return (
      <motion.div
        ref={ref}
        data-project-image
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
      data-project-image
      className={baseClassName}
      style={{ ...sizeStyle, ...motionStyle }}
    >
      {inner}
    </motion.div>
  );
}
