import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ContactLeadForm } from "@/components/contact/ContactLeadForm";
import { Button } from "@/components/ui/Button";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getProjectBySlug, projects } from "@/data/projects";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);

  if (!project) return {};

  return {
    title: `${project.name} | Akshdeep`,
    description: `${project.shortDescription} Located at ${project.location}.`,
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-background pb-24 pt-[7.85rem] text-foreground md:pb-32">
      <div className="relative h-[74vh] w-full">
        <Image
          priority
          alt={`Rendering showcasing ${project.name}`}
          className="object-cover"
          decoding="sync"
          fill
          sizes="100vw"
          src={project.image}
        />

        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black via-black/72 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-14 md:flex-row md:items-end md:justify-between md:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent-gold">{project.status}</p>
            <h1 className="mt-6 font-serif text-[clamp(2.8rem,4vw,4.8rem)] leading-tight">{project.name}</h1>
            <p className="mt-3 text-muted">{project.location}</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Button data-cursor="grow" href="/projects" variant="ghost">
              All projects
            </Button>
            <Button data-cursor="grow" href="#enquire-project" variant="primary">
              Enquire
            </Button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-12 px-6 py-16 md:space-y-16 md:px-12">
        <section>
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)]">Project overview</h2>
          <GoldDivider className="my-10" />
          <p className="max-w-3xl text-lg leading-relaxed text-muted">{project.shortDescription}</p>
        </section>

        <section>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-accent-gold">Configurations</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {project.configurations.map((config) => (
              <li className="rounded-3xl border border-border/55 px-6 py-5 text-xl" key={config}>
                {config}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-accent-gold">Amenities</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {project.amenities.map((amenity) => (
              <li className="border-b border-accent-gold/25 pb-3 text-muted" key={amenity}>
                {amenity}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-accent-gold">Highlights</h3>
          <ul className="mt-4 space-y-3 text-muted">
            {project.highlights.map((highlight) => (
              <li key={highlight}>• {highlight}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="text-[12px] font-semibold uppercase tracking-[0.3em] text-accent-gold">Deliverability</h3>
          <p className="max-w-3xl text-lg leading-relaxed text-muted">
            Target year {project.year}. {project.units} residences choreographed with allied landscape partners. Detailed costing is released post an on-site walkthrough and MahaRERA clearance.
          </p>
        </section>

        <div className="scroll-mt-36 space-y-6" id="enquire-project">
          <GoldDivider />
          <h3 className="mt-10 font-serif text-3xl">{`Discuss ${project.name}`}</h3>
          <p className="max-w-xl text-muted">Our concierge acknowledges every note within two working days.</p>
          <div className="mt-8 max-w-xl">
            <ContactLeadForm lockedProjectSlug={project.slug} />
          </div>
        </div>
      </div>
    </article>
  );
}
