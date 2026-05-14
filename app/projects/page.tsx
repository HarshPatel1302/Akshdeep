"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const FILTERS: Array<{ label: string; key: Project["status"] | "All" }> = [
  { label: "All", key: "All" },

  {

    label: "Completed",

    key: "Completed",

  },

  {

    label: "Ongoing",
    key: "Ongoing",
  },

  {

    label: "Upcoming",
    key: "Upcoming",

  },

];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("All");

  const visible = useMemo(() => projects.filter((item) => (filter === "All" ? true : item.status === filter)), [filter]);

  return (
    <div className="bg-background pb-16 pt-[8rem] md:pb-36 md:pt-[9rem]">

      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <Eyebrow>Portfolio</Eyebrow>

        <header className="mt-8 space-y-5">
          <h1 className="font-serif text-[clamp(2.85rem,4vw,4.5rem)]">Every marquee, catalogued thoughtfully</h1>



          <GoldDivider />




          <div className="flex flex-wrap gap-3">

            {FILTERS.map((chip) => (

              <button
                aria-pressed={filter === chip.key}
                className={cn(
                  "rounded-full border px-6 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]",
                  chip.key === filter
                    ? "border-accent-gold bg-accent-gold text-background"


                    : "border-border bg-transparent text-muted hover:border-accent-gold",
                )}
                key={chip.key}



                type="button"




                onClick={() => setFilter(chip.key)}
              >
                {chip.label}
              </button>




            ))}

          </div>

        </header>






        <motion.div layout className="mt-16 grid gap-10 lg:grid-cols-3">


          <AnimatePresence initial={false}>
            {visible.map((project) => (

              <motion.div key={project.slug} animate={{ opacity: 1 }} exit={{ opacity: 0 }} initial={{ opacity: 0 }}>
                <ProjectCard project={project} />
              </motion.div>






            ))}
          </AnimatePresence>
        </motion.div>



      </div>



    </div>

  );


}
