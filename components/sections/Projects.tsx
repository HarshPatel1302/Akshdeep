"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Script from "next/script";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useEnquiry } from "@/components/contact/EnquiryContext";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { RevealHeading } from "@/components/ui/RevealHeading";
import { company } from "@/data/company";
import { contactProjectSlugs } from "@/lib/contact-schema";
import { projects, type Project, type ProjectStatus } from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterKey = "All" | ProjectStatus;

const STATUS_ORDER: ProjectStatus[] = ["Completed", "Ongoing", "Upcoming"];

const SITE_URL =
  typeof process.env.NEXT_PUBLIC_SITE_URL === "string" &&
  process.env.NEXT_PUBLIC_SITE_URL.trim().length > 0
    ? process.env.NEXT_PUBLIC_SITE_URL.trim()
    : "https://www.akshdeepbuilders.in";

const NAMED_SLUG_SET = new Set<string>(contactProjectSlugs);

function badgeLabel(project: Project): string {
  if (project.status === "Completed") return "Completed";
  if (project.isRedevelopment) return "Upcoming · Redevelopment";
  if (project.status === "Upcoming") return "Upcoming";
  return project.status;
}

export function Projects() {
  const reduce = useReducedMotion();
  const { enquireAbout } = useEnquiry();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const availableStatuses = useMemo<ProjectStatus[]>(() => {
    const present = new Set(projects.map((project) => project.status));
    return STATUS_ORDER.filter((status) => present.has(status));
  }, []);

  const filters = useMemo<FilterKey[]>(() => ["All", ...availableStatuses], [availableStatuses]);

  const [filter, setFilter] = useState<FilterKey>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.status === filter),
    [filter],
  );

  useEffect(() => {
    if (!openSlug) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        const slug = openSlug;
        setOpenSlug(null);
        if (slug) {
          const trigger = triggerRefs.current[slug];
          trigger?.focus();
        }
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openSlug]);

  useEffect(() => {
    if (!openSlug) return;
    const stillVisible = visible.some((project) => project.slug === openSlug);
    if (!stillVisible) setOpenSlug(null);
  }, [visible, openSlug]);

  const handleToggle = useCallback((slug: string) => {
    setOpenSlug((current) => (current === slug ? null : slug));
  }, []);

  const itemListJsonLd = useMemo(() => {
    const namedProjects = projects.filter((project) => NAMED_SLUG_SET.has(project.slug));
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      itemListElement: namedProjects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Residence",
          name: project.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: project.location,
            addressRegion: "Maharashtra",
            addressCountry: "India",
          },
          url: `${SITE_URL}/#projects`,
        },
      })),
    };
  }, []);

  return (
    <section
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-border/35 bg-background py-16 md:py-32"
      id="projects"
    >
      <Script
        id="akshdeep-projects-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
        strategy="afterInteractive"
      />

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <Reveal stagger as="header" className="space-y-5">
          <RevealItem>
            <Eyebrow>02 — Our Projects</Eyebrow>
          </RevealItem>
          <RevealHeading
            as="h2"
            className="font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-tight tracking-tight"
            id="projects-heading"
            text={"Homes we have built.\nHomes we are building."}
          />
          <RevealItem>
            <GoldDivider />
          </RevealItem>
          <RevealItem>
            <p className="max-w-3xl text-muted">
              We have delivered 10 residential projects across Panvel, Roadpali, Kalamboli,
              Vichimbe and Adhai Panvel. Three new redevelopment projects are now underway.
            </p>
          </RevealItem>
        </Reveal>

        {/* ── Filter tabs ── */}
        <div
          role="tablist"
          aria-label="Filter projects by status"
          className="mt-10 flex flex-wrap gap-3"
        >
          {filters.map((key) => {
            const isActive = filter === key;
            return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setFilter(key)}
                className={cn(
                  "min-h-[44px] rounded-full border px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] transition",
                  isActive
                    ? "border-accent-gold bg-accent-gold text-background"
                    : "border-border bg-transparent text-muted hover:border-accent-gold hover:text-foreground",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold",
                )}
              >
                {key}
              </button>
            );
          })}
        </div>

        {(filter === "All" || filter === "Upcoming") && (
          <p className="mt-8 max-w-3xl text-sm text-muted">
            Our upcoming redevelopment projects — where work has already begun.
          </p>
        )}

        {/* ── Grid ── */}
        <motion.ul
          layout
          className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((project) => {
              const isNamed = NAMED_SLUG_SET.has(project.slug);
              const isOpen = openSlug === project.slug;
              const triggerId = `project-trigger-${project.slug}`;
              const panelId = `project-panel-${project.slug}`;

              return (
                <motion.li
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "group flex flex-col overflow-hidden rounded-3xl border border-border/55 bg-surface shadow-[inset_0_0_60px_rgba(0,0,0,0.35)] transition-colors",
                    isOpen ? "border-accent-gold/55" : "hover:border-accent-gold/35",
                    project.comingSoon ? "opacity-95" : "",
                  )}
                >
                  {project.hasPhoto && !project.comingSoon ? (
                    <ProjectImage
                      src={project.image}
                      alt={`${project.name}, ${project.location}`}
                      aspectRatio="16/11"
                      reveal
                      parallax={8}
                      className="rounded-t-3xl border-b border-accent-gold/15"
                    />
                  ) : (
                    <ImagePlaceholder
                      aspectRatio="16/11"
                      muted={project.comingSoon}
                      reveal
                      parallax={8}
                      className="rounded-t-3xl border-b border-accent-gold/15"
                    />
                  )}

                  <div className="flex flex-1 flex-col gap-4 px-6 py-6">
                    <span
                      className={cn(
                        "inline-flex w-fit rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em]",
                        "border-accent-gold/40 bg-accent-gold/10 text-accent-gold-soft",
                      )}
                    >
                      {badgeLabel(project)}
                    </span>

                    <div className="space-y-1">
                      <h3 className="font-serif text-2xl text-foreground md:text-[1.65rem]">
                        {project.name}
                      </h3>
                      <p className="text-sm text-muted">{project.location}</p>
                    </div>

                    {project.comingSoon ? (
                      <p className="text-sm leading-relaxed text-muted">
                        A new redevelopment project in Panvel. The name will be announced soon —
                        stay tuned for updates.
                      </p>
                    ) : (
                      <div className="mt-auto pt-2">
                        <button
                          ref={(node) => {
                            triggerRefs.current[project.slug] = node;
                          }}
                          aria-controls={panelId}
                          aria-expanded={isOpen}
                          id={triggerId}
                          type="button"
                          onClick={() => handleToggle(project.slug)}
                          className={cn(
                            "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-accent-gold/55 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground transition",
                            "hover:border-accent-gold hover:text-accent-gold-soft",
                            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold",
                          )}
                        >
                          {isNamed && isOpen ? "Hide Details" : "View Details"}
                          <motion.span
                            aria-hidden
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: reduce ? 0 : 0.3 }}
                            className="inline-flex"
                          >
                            <ChevronDown className="h-4 w-4" aria-hidden />
                          </motion.span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ── Inline accordion ── */}
                  {!project.comingSoon ? (
                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          key="panel"
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={reduce ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                          animate={reduce ? { opacity: 1, height: "auto" } : { opacity: 1, height: "auto" }}
                          exit={reduce ? { opacity: 0, height: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: reduce ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden border-t border-accent-gold/25 bg-background/60"
                        >
                          <div className="space-y-5 px-6 py-7 text-sm leading-relaxed text-muted">
                            {project.hasPhoto ? (
                              <ProjectImage
                                src={project.image}
                                alt={`${project.name}, ${project.location}`}
                                aspectRatio="16/9"
                                className="rounded-2xl"
                              />
                            ) : (
                              <ImagePlaceholder
                                aspectRatio="16/9"
                                className="rounded-2xl"
                              />
                            )}

                            <dl className="grid gap-3 sm:grid-cols-2">
                              <div className="space-y-1">
                                <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-gold">
                                  Status
                                </dt>
                                <dd className="text-foreground opacity-90">{badgeLabel(project)}</dd>
                              </div>
                              <div className="space-y-1">
                                <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-gold">
                                  Location
                                </dt>
                                <dd className="text-foreground opacity-90">{project.location}</dd>
                              </div>
                              {typeof project.year === "number" ? (
                                <div className="space-y-1">
                                  <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-gold">
                                    Year
                                  </dt>
                                  <dd className="text-foreground opacity-90">{project.year}</dd>
                                </div>
                              ) : null}
                              {typeof project.units === "number" ? (
                                <div className="space-y-1">
                                  <dt className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-gold">
                                    Units
                                  </dt>
                                  <dd className="text-foreground opacity-90">{project.units}</dd>
                                </div>
                              ) : null}
                            </dl>

                            {project.shortDescription ? (
                              <p>{project.shortDescription}</p>
                            ) : null}

                            {project.amenities && project.amenities.length > 0 ? (
                              <div className="space-y-2">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-accent-gold">
                                  Amenities
                                </p>
                                <ul className="grid gap-2 sm:grid-cols-2">
                                  {project.amenities.map((amenity) => (
                                    <li key={amenity}>• {amenity}</li>
                                  ))}
                                </ul>
                              </div>
                            ) : null}

                            <div className="pt-2">
                              <MagneticButton strength={5}>
                                <Button
                                  variant="primary"
                                  size="sm"
                                  data-cursor="grow"
                                  onClick={() => enquireAbout(project.slug)}
                                >
                                  Enquire about this project
                                </Button>
                              </MagneticButton>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  ) : null}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        <p className="mt-10 text-[11px] text-muted">
          For specific home sizes, prices, or a site visit, contact us at{" "}
          <a
            className="text-accent-gold underline-offset-4 hover:underline"
            href={`mailto:${company.email}`}
          >
            {company.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
