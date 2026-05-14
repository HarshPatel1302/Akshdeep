"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const HEADLINE_LINES = ["Crafting Homes.", "Building Legacies."];

const FEATURED_SLUG = "prayag-galaxy";

/** Focal bias so on-photo signage stays clear of the bottom text overlay (object-cover 3/4 crop). */
const FEATURED_IMAGE_OBJECT_POSITION = "70% 34%";
const FEATURED_IMAGE_CLASS = "scale-[1.08]";

const STATS = [
  { value: "20+", label: "YEARS" },
  { value: "10", label: "COMPLETED" },
  { value: "1100+", label: "HAPPY FAMILIES" },
  { value: "1M+", label: "SQ.FT." },
];

function FeaturedProjectCardDesktop({
  featured,
  featuredMeta,
  reduce,
  cardY,
}: {
  featured: Project;
  featuredMeta: string;
  reduce: boolean;
  cardY: MotionValue<number>;
}) {
  return (
    <motion.div
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      className="hidden min-h-0 lg:block"
      initial={reduce ? {} : { opacity: 0, y: 28 }}
      style={reduce ? {} : { y: cardY }}
      transition={{ duration: 0.95, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        aria-label={`Featured project: ${featured.name} — View details`}
        className="group relative block max-w-[290px] overflow-hidden rounded-2xl border border-accent-gold/35 bg-background/60 shadow-[0_32px_80px_rgba(0,0,0,0.6)] backdrop-blur-md"
        data-cursor="grow"
        href="#projects"
      >
        <span aria-hidden className="pointer-events-none absolute left-2.5 top-2.5 z-10 h-5 w-5 border-l border-t border-accent-gold/70" />
        <span aria-hidden className="pointer-events-none absolute right-2.5 top-2.5 z-10 h-5 w-5 border-r border-t border-accent-gold/70" />

        <div className="relative overflow-hidden">
          {featured.hasPhoto ? (
            <ProjectImage
              src={featured.image}
              alt={`${featured.name}, ${featured.location}`}
              aspectRatio="3/4"
              imageClassName={FEATURED_IMAGE_CLASS}
              objectPosition={FEATURED_IMAGE_OBJECT_POSITION}
              priority={false}
              reveal
              sizes="(min-width: 1280px) 290px, 280px"
            />
          ) : (
            <ImagePlaceholder aspectRatio="3/4" reveal />
          )}
          <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
        </div>

        <div className="p-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-accent-gold">Featured</p>
          <p className="mt-2 font-serif text-xl leading-tight">{featured.name}</p>
          <p className="mt-1 text-[12px] text-muted">{featuredMeta}</p>
          <span className="mt-4 flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-gold">
            View <span aria-hidden>→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

function FeaturedProjectCardMobile({
  featured,
  featuredMeta,
  reduce,
}: {
  featured: Project;
  featuredMeta: string;
  reduce: boolean;
}) {
  return (
    <motion.div
      animate={reduce ? {} : { opacity: 1, y: 0 }}
      className="mt-10 w-full min-w-0 max-w-full lg:hidden"
      initial={reduce ? {} : { opacity: 0, y: 16 }}
      transition={{ duration: 0.75, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        aria-label={`Featured project: ${featured.name} — View details`}
        className={cn(
          "flex max-w-full min-w-0 gap-4 overflow-hidden rounded-2xl border border-accent-gold/35 bg-background/70 p-4 shadow-[0_20px_56px_rgba(0,0,0,0.45)] backdrop-blur-md",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold",
        )}
        data-cursor="grow"
        href="#projects"
      >
        <div className="relative w-[118px] shrink-0 overflow-hidden rounded-xl border border-accent-gold/20">
          {featured.hasPhoto ? (
            <ProjectImage
              src={featured.image}
              alt={`${featured.name}, ${featured.location}`}
              aspectRatio="3/4"
              className="rounded-xl ring-0"
              imageClassName={FEATURED_IMAGE_CLASS}
              objectPosition={FEATURED_IMAGE_OBJECT_POSITION}
              priority
              sizes="128px"
            />
          ) : (
            <ImagePlaceholder aspectRatio="3/4" className="rounded-xl ring-0" />
          )}
          <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-0.5 pr-1">
          <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-accent-gold">Featured</p>
          <p className="font-serif text-lg leading-snug text-foreground">{featured.name}</p>
          <p className="text-[12px] leading-snug text-muted">{featuredMeta}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-accent-gold">
            View <span aria-hidden>→</span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const featured =
    projects.find((project) => project.slug === FEATURED_SLUG) ?? projects[0];
  const featuredMeta = `${featured.location} · ${featured.status}`;
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.6]);

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh flex-col overflow-x-hidden"
      id="hero"
    >
      {/* ── Background placeholder (final hero image is dropped here later) ── */}
      <div aria-hidden className="absolute inset-0 -z-30 overflow-hidden">
        <ImagePlaceholder
          aspectRatio="auto"
          fill
          hideLabel
          className="rounded-none ring-0"
        />
        {/* Gold duotone tint */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: "rgba(201,169,97,0.07)", mixBlendMode: "color" }}
        />
      </div>

      {/* ── Gradient overlays ── */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          background:
            "linear-gradient(105deg, rgba(11,15,20,0.93) 0%, rgba(11,15,20,0.72) 46%, rgba(11,15,20,0.52) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-20 h-72 bg-gradient-to-t from-background to-transparent"
      />

      {/* ── Faint watermark ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-4 -left-6 -z-10 select-none overflow-hidden font-serif leading-none text-foreground"
        style={{ fontSize: "18vw", opacity: 0.035 }}
      >
        AKSHDEEP
      </div>

      {/* ── Main content ── */}
      <motion.div
        className="relative z-10 mx-auto flex w-full min-w-0 max-w-7xl flex-1 flex-col px-6 pb-0 pt-36 md:px-12"
        style={reduce ? undefined : { scale: heroScale, opacity: heroOpacity }}
      >
        <div className="grid min-w-0 flex-1 content-center gap-10 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-start lg:gap-16 xl:grid-cols-[minmax(0,1fr)_290px]">
          {/* ── LEFT: Headline + CTA ── */}
          <div className="min-w-0 space-y-8">
            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] font-semibold uppercase tracking-[0.38em] text-accent-gold"
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              01 — Introducing
            </motion.p>

            {/* Headline – line-by-line mask reveal */}
            <h1
              className="font-serif font-medium leading-[0.92] tracking-[-0.02em] max-sm:text-[clamp(2.55rem,7.5vw,3.85rem)] sm:text-[clamp(3.4rem,9vw,7.8rem)]"
              id="hero-heading"
            >
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span key={line} className="block overflow-hidden">
                  <motion.span
                    animate={reduce ? {} : { y: "0%", clipPath: "inset(0 0 0% 0)" }}
                    className="block will-change-transform"
                    initial={reduce ? {} : { y: "105%", clipPath: "inset(0 0 100% 0)" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.1 + lineIdx * 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              animate={{ opacity: 1, y: 0 }}
              className="max-w-md text-lg leading-relaxed text-foreground/70"
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            >
              Since 2003 — building trusted homes across Navi Mumbai.
            </motion.p>

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-wrap gap-5"
              initial={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.7, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticButton strength={6}>
                <Button data-cursor="grow" href="#projects" variant="primary">
                  Explore Projects
                </Button>
              </MagneticButton>
              <MagneticButton strength={5}>
                <Button data-cursor="grow" href="#contact" variant="ghost">
                  Talk to Us →
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          <FeaturedProjectCardDesktop
            cardY={cardY}
            featured={featured}
            featuredMeta={featuredMeta}
            reduce={!!reduce}
          />
        </div>

        <FeaturedProjectCardMobile
          featured={featured}
          featuredMeta={featuredMeta}
          reduce={!!reduce}
        />

        {/* ── Scroll indicator – bottom-center ── */}
        <div
          aria-hidden
          className="pointer-events-none flex flex-col items-center pb-10"
        >
          {!reduce ? (
            <>
              <span className="mb-2 rotate-90 text-[9px] font-semibold tracking-[0.38em] text-muted opacity-70">
                SCROLL
              </span>
              <motion.span
                animate={{ scaleY: [0, 1, 0] }}
                className="block h-14 w-px origin-top bg-accent-gold"
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
              />
            </>
          ) : (
            <span className="text-[9px] font-semibold tracking-[0.38em] text-muted">SCROLL</span>
          )}
        </div>
      </motion.div>

      {/* ── Stats strip ── */}
      <div className="relative z-10 border-t border-accent-gold/28 bg-background/78 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-6 py-4 md:flex md:flex-row md:flex-nowrap md:items-center md:justify-center md:gap-0 md:divide-x md:divide-accent-gold/22 md:px-12">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-0.5 px-2 py-1 md:px-9 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-serif text-xl font-medium text-accent-gold md:text-2xl">
                {stat.value}
              </span>
              <span className="max-sm:text-[8px] text-[9px] font-semibold uppercase tracking-[0.28em] text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
