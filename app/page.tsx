import dynamic from "next/dynamic";

import { About } from "@/components/sections/About";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Process } from "@/components/sections/Process";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

import { features } from "@/data/features";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";

const LocationsMap = dynamic(
  () =>
    import("@/components/sections/LocationsMap").then((m) => ({ default: m.LocationsMap })),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="h-[540px] w-full bg-background border-y border-border/35"
      />
    ),
  },
);

export default function HomePage() {
  return (
    <div className="bg-background text-foreground">
      <Hero />
      <MarqueeStrip />
      <About />
      <FeaturedProjects projects={projects} />
      <WhyChooseUs features={features} />
      <Stats />
      <Process />
      <Testimonials items={testimonials} />
      <LocationsMap />
      <ContactCTA />
    </div>
  );
}
