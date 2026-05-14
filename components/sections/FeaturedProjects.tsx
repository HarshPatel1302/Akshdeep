"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { Eyebrow } from "@/components/ui/Eyebrow";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  projects: Project[];
};

export function FeaturedProjects({ projects }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const matchMediaScope = gsap.matchMedia();

      matchMediaScope.add("(min-width: 768px)", () => {
        const track = trackRef.current;

        const wrap = wrapRef.current;

        if (!track || !wrap) {
          return undefined;
        }

        const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0);

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            invalidateOnRefresh: true,
            trigger: wrap,
            start: "top top",
            end: () => `+=${Math.max(distance(), window.innerHeight * projects.length * 1.05)}`,
            pin: true,
            scrub: 1,
          },
        });

        return () => {
          tween.scrollTrigger?.kill(true);
          tween.kill();
        };
      });

      return () => {
        matchMediaScope.revert();
      };
    },
    {
      dependencies: [projects.length],
      scope: wrapRef,
    },
  );

  const total = Math.max(projects.length, 1).toString().padStart(2, "0");

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="border-t border-border/35 bg-surface py-16 md:bg-background md:pb-32 md:pt-24"
      id="featured-projects"
    >
      <div className="mx-auto w-full max-w-7xl space-y-6 px-6 md:space-y-12 md:px-12">
        <div className="space-y-4">
          <Eyebrow>{`02 — Projects`}</Eyebrow>

          <h2 className="font-serif text-[clamp(2rem,4vw,3.65rem)]" id="featured-projects-heading">
            Signature developments
          </h2>

          <GoldDivider />

          <p className="max-w-3xl text-muted">
            Glide through curated deliveries—completed townships and towers that explain why families keep returning across generations.
          </p>
        </div>
      </div>

      <div ref={wrapRef} className="relative mt-10 overflow-hidden md:mt-14">
        <div
          ref={trackRef}
          className={cn(
            "flex flex-col gap-12 overflow-visible px-6 pb-8",
            "md:h-screen md:flex-row md:flex-nowrap md:gap-0 md:overflow-visible md:px-12 md:pb-0",
            "[&>article]:w-full md:[&>article]:min-h-[100vh] md:[&>article]:w-screen [&>article]:lg:rounded-[32px]",
          )}
        >
          {projects.map((project, index) => (
            <article
              aria-label={`Featured project ${project.name}`}
              className={cn(
                "flex flex-col rounded-3xl border border-border/55 bg-[rgba(5,11,18,0.78)] backdrop-blur-2xl",
                "md:h-screen md:flex-row md:rounded-none md:bg-transparent md:backdrop-blur-0 lg:rounded-[42px]",
              )}
              key={project.slug}
            >
              <div className="relative min-h-[340px] flex-1 overflow-hidden shadow-[inset_0_0_60px_rgba(0,0,0,0.4)] md:flex-[3] lg:min-h-0 md:min-h-0">
                <Image
                  alt={`Rendering showcasing ${project.name}`}
                  className="img-cinematic-dark rounded-t-3xl object-cover md:rounded-none"
                  decoding="async"
                  fill
                  sizes="100vw"
                  src={project.image}
                />

                <div className="pointer-events-none absolute inset-0 rounded-t-3xl bg-gradient-to-t from-black/60 via-transparent to-transparent md:rounded-none" />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-7 px-6 py-10 md:flex-[2] md:px-14 md:py-24">
                <div className="space-y-3">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.32em] text-accent-gold">
                    {`${String(index + 1).padStart(2, "0")} / ${total}`}
                  </p>

                  <h3 className="font-serif text-4xl">{project.name}</h3>

                  <p className="text-muted">{project.location}</p>

                  <dl className="grid gap-2 text-[13px] text-muted md:gap-4">
                    <div className="flex flex-col gap-2 border-t border-accent-gold/25 pt-3 sm:flex-row sm:justify-between sm:gap-6">
                      <dt className="font-semibold text-foreground/80 uppercase tracking-[0.18em]">Configuration</dt>
                      <dd>{project.configurations.join(", ")}</dd>
                    </div>
                    <div className="flex flex-col gap-2 border-t border-accent-gold/25 pt-3 sm:flex-row sm:justify-between sm:gap-6">
                      <dt className="font-semibold text-foreground/80 uppercase tracking-[0.18em]">Status</dt>
                      <dd className="text-accent-gold">{project.status}</dd>
                    </div>
                  </dl>
                </div>

                <p className="text-lg text-muted/90">{project.shortDescription}</p>

                <Link className="text-[13px] font-semibold uppercase tracking-[0.28em] text-accent-gold" data-cursor="grow" href={`/projects/${project.slug}`}>
                  View Project<span aria-hidden>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
