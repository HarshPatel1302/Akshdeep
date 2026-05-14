import dynamic from "next/dynamic";

import { EnquiryProvider } from "@/components/contact/EnquiryContext";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { Process } from "@/components/sections/Process";
import { Projects } from "@/components/sections/Projects";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

import { features } from "@/data/features";
import { testimonials } from "@/data/testimonials";

const LocationsMap = dynamic(
  () =>
    import("@/components/sections/LocationsMap").then((m) => ({ default: m.LocationsMap })),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden
        className="h-[540px] w-full border-y border-border/35 bg-background"
      />
    ),
  },
);

export default function HomePage() {
  return (
    <EnquiryProvider>
      <div className="bg-background text-foreground">
        <Hero />
        <MarqueeStrip />
        <About />
        <Projects />
        <WhyChooseUs features={features} />
        <Stats />
        <Process />
        <Testimonials items={testimonials} />
        <LocationsMap />
        <Contact />
      </div>
    </EnquiryProvider>
  );
}
