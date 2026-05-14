"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const BADGE_THEME: Record<Project["status"], string> = {
  Completed: "border-emerald-500/35 bg-emerald-500/10 text-emerald-200",
  Ongoing: "border-accent-gold/35 bg-accent-gold/10 text-accent-gold-soft",
  Upcoming: "border-sky-500/35 bg-sky-500/10 text-sky-100",
};

type ProjectCardProps = {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function ProjectCard({
  project,
  className,
  sizes = "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw",
  priority,
}: ProjectCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-border/60 bg-surface shadow-[inset_0_0_60px_rgba(0,0,0,0.35),inset_0_0_0_1px_rgba(255,255,255,0.02)] transition duration-[250ms] ease-out hover:-translate-y-2 hover:border-accent-gold/40 hover:shadow-gold-glow",
        className,
      )}
    >
      <Link
        aria-label={`View project ${project.name}`}
        className="block text-left outline-none transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold"
        data-cursor="grow"
        href={`/projects/${project.slug}`}
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          {!reduceMotion ? (
            <>
              <motion.div
                className="relative h-full w-full bg-surface"
                initial={{ clipPath: "inset(0 0 0 100%)", opacity: 0 }}
                viewport={{ margin: "-6% 0px", once: true }}
                transition={{ duration: 0.92, ease: [0.16, 1, 0.3, 1] }}
                whileInView={{ clipPath: "inset(0 0 0 0)", opacity: 1 }}
              >
                <motion.div
                  className="relative h-full w-full"
                  initial={{ scale: 1.16 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ margin: "-6% 0px", once: true }}
                  whileInView={{ scale: 1 }}
                >
                  <Image
                    priority={priority}
                    alt={`Rendering of ${project.name} residential development`}
                    fill
                    className="img-cinematic object-cover"
                    decoding="async"
                    sizes={sizes}
                    src={project.image}
                  />
                </motion.div>
              </motion.div>

              {/* vignette + gold bottom gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent" />
            </>
          ) : (
            <>
              <div className="relative h-full w-full">
                <Image
                  priority={priority}
                  alt={`Rendering of ${project.name} residential development`}
                  fill
                  className="img-cinematic object-cover"
                  decoding="async"
                  sizes={sizes}
                  src={project.image}
                />
              </div>

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/72 via-transparent" />
            </>
          )}
        </div>

        <div className="space-y-3 px-5 py-6">
          <span
            className={cn(
              "inline-flex rounded-full border px-4 py-1 text-[10px] uppercase tracking-[0.3em]",
              BADGE_THEME[project.status],
            )}
          >
            {project.status}
          </span>

          <div className="space-y-1">
            <h3 className="font-serif text-2xl text-foreground transition group-hover:text-accent-gold">
              {project.name}
            </h3>
            <p className="text-sm text-muted">{project.location}</p>
          </div>

          <p className="text-xs uppercase tracking-[0.24em] text-accent-gold">View Project →</p>
        </div>
      </Link>
    </article>
  );
}
