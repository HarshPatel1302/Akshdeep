import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-t border-border/35 bg-background py-16 md:py-32"
      id="projects"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <header className="space-y-5">
          <Eyebrow>02 — Our Projects</Eyebrow>
          <h2
            className="font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-tight tracking-tight"
            id="projects-heading"
          >
            Homes we have built. Homes we are building.
          </h2>
          <GoldDivider />
          <p className="max-w-3xl text-muted">
            Browse our delivered homes across Navi Mumbai, plus the upcoming redevelopment projects
            where work has already begun.
          </p>
        </header>

        <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <li
              key={project.slug}
              className="rounded-3xl border border-border/55 bg-surface px-6 py-7 text-muted"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent-gold">
                {project.status}
              </p>
              <p className="mt-3 font-serif text-2xl text-foreground">{project.name}</p>
              <p className="mt-1 text-sm">{project.location}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
